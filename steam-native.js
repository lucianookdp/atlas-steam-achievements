const path = require('node:path');
const { spawn } = require('node:child_process');
const { system32 } = require('./steam-client');

const MAX_IDS = 1;
const MAX_OUTPUT = 1_000_000;
const TIMEOUT_MS = 30_000;

function validateIds(ids) {
  if (!Array.isArray(ids) || ids.length !== MAX_IDS) throw new Error('O envio experimental aceita uma conquista por confirmação.');
  if (ids.some(id => typeof id !== 'string' || !id || id.length > 256 || /[\x00-\x1f]/.test(id))) throw new Error('ID de conquista inválido.');
  if (new Set(ids).size !== ids.length) throw new Error('Há conquistas repetidas na seleção.');
  return ids;
}

function runNative(mode, appid, { dll, ids = [], expectedSteamId = '' }, spawnProcess = spawn) {
  if (!['probe', 'unlock'].includes(mode)) return Promise.reject(new Error('Ação inválida.'));
  try {
    if (!dll) throw new Error('Não foi encontrada a biblioteca Steamworks deste jogo.');
    if (mode === 'unlock') {
      validateIds(ids);
      if (!/^7656119\d{10}$/.test(expectedSteamId)) throw new Error('Verifique a conta Steam antes do envio.');
    }
  }
  catch (error) { return Promise.reject(error); }
  return new Promise((resolve, reject) => {
    const script = path.join(__dirname, 'steam-native.ps1');
    const shell = path.basename(dll).toLowerCase() === 'steam_api.dll'
      ? path.join(process.env.SystemRoot || 'C:\\Windows', 'SysWOW64', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
      : system32('WindowsPowerShell', 'v1.0', 'powershell.exe');
    const child = spawnProcess(shell, ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', script, '-Mode', mode, '-DllPath', dll, '-AppId', String(appid)], {
      windowsHide: true,
      stdio: ['pipe', 'pipe', 'pipe'],
      // PSModulePath from a newer PowerShell would stop this one from loading its own modules.
      env: { ...process.env, PSModulePath: undefined, SteamAppId: String(appid), SteamGameId: String(appid) }
    });
    let stdout = ''; let stderr = ''; let settled = false;
    const finish = (error, value) => { if (settled) return; settled = true; clearTimeout(timer); error ? reject(error) : resolve(value); };
    const timer = setTimeout(() => { child.kill(); finish(new Error('A Steam não respondeu a tempo.')); }, TIMEOUT_MS);
    child.stdout.on('data', chunk => { stdout += chunk.toString('utf8'); if (stdout.length > MAX_OUTPUT) { child.kill(); finish(new Error('Resposta da Steam grande demais.')); } });
    child.stderr.on('data', chunk => { stderr += chunk.toString('utf8'); if (stderr.length > 4000) stderr = stderr.slice(-4000); });
    child.on('error', error => finish(new Error(`Não foi possível iniciar o conector: ${error.message}`)));
    child.on('close', code => {
      if (settled) return;
      try {
        const result = JSON.parse(stdout.trim());
        if (code !== 0 || !result.ok) return finish(new Error(result.error || 'A Steam recusou a operação.'));
        finish(null, result);
      } catch { finish(new Error(`O conector falhou${stderr ? `: ${stderr.trim()}` : '.'}`)); }
    });
    child.stdin.on('error', () => {});
    child.stdin.end(JSON.stringify({ ids: mode === 'unlock' ? ids : [], expectedSteamId }));
  });
}

module.exports = { validateIds, runNative };
