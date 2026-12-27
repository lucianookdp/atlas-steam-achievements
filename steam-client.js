const fs = require('node:fs');
const path = require('node:path');
const { execFile, execFileSync } = require('node:child_process');

// Full paths, so a program with the same name in the current folder is never run instead.
function system32(...file) { return path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', ...file); }

const STEAM_KEY = 'HKCU\\Software\\Valve\\Steam';
// Wallpaper Engine stays open in the background and is not a game. Keep this in step with steam-native.ps1.
const NOT_GAMES = new Set(['431960']);
const MAX_DEPTH = 8;
const ANTI_CHEAT = /anti-?cheat|start_protected_game|battleye|beservice|equ8|xigncode|nprotect|gameguard|punkbuster|faceit/i;

function decodeVdf(value) { return value.replace(/\\\\/g, '\\').replace(/\\"/g, '"'); }
function vdfValue(contents, key) {
  const match = contents.match(new RegExp('"' + key + '"\\s+"((?:\\\\.|[^"\\\\])*)"', 'i'));
  return match ? decodeVdf(match[1]) : null;
}
function registryValue(key, name) {
  try {
    const output = execFileSync(system32('reg.exe'), ['query', key, '/v', name], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] });
    return output.match(/REG_\w+\s+(.+?)\s*$/m)?.[1] ?? null;
  } catch { return null; }
}

let cachedRoot;
function steamRoot() {
  if (cachedRoot) return cachedRoot;
  const candidates = [registryValue(STEAM_KEY, 'SteamPath'), path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Steam')];
  cachedRoot = candidates.find(candidate => candidate && fs.existsSync(candidate));
  if (cachedRoot) cachedRoot = path.normalize(cachedRoot);
  return cachedRoot || null;
}
function libraryPaths() {
  const root = steamRoot();
  if (!root) return [];
  const libraries = new Map([[root.toLowerCase(), root]]);
  try {
    const data = fs.readFileSync(path.join(root, 'steamapps', 'libraryfolders.vdf'), 'utf8');
    for (const match of data.matchAll(/"path"\s+"((?:\\.|[^"\\])*)"/gi)) {
      const library = path.normalize(decodeVdf(match[1]));
      libraries.set(library.toLowerCase(), library);
    }
  } catch { /* Only the main library exists. */ }
  return [...libraries.values()];
}
function installedGames(libraries = libraryPaths()) {
  const games = new Map();
  for (const library of libraries) {
    let files;
    try { files = fs.readdirSync(path.join(library, 'steamapps')); } catch { continue; }
    for (const filename of files) {
      const appid = /^appmanifest_(\d+)\.acf$/i.exec(filename)?.[1];
      if (!appid || appid === '228980') continue;
      try {
        const contents = fs.readFileSync(path.join(library, 'steamapps', filename), 'utf8');
        const name = vdfValue(contents, 'name');
        const folder = vdfValue(contents, 'installdir');
        if (!name || !folder || folder === '.' || folder.includes('..') || /[\\/:]/.test(folder)) continue;
        games.set(appid, { appid, name, root: path.join(library, 'steamapps', 'common', folder) });
      } catch { /* Ignore an unreadable manifest. */ }
    }
  }
  return games;
}

function activeAccount() {
  const id = Number(registryValue(`${STEAM_KEY}\\ActiveProcess`, 'ActiveUser'));
  return id > 0 ? String(id) : null;
}

function activeSteamId() {
  const account = activeAccount();
  return account && String(76561197960265728n + BigInt(account));
}

// The public profile name. The login name in the same file is never read.
function accountName(steamId, root = steamRoot()) {
  try {
    const users = fs.readFileSync(path.join(root, 'config', 'loginusers.vdf'), 'utf8');
    const start = users.indexOf(`"${steamId}"`);
    return start < 0 ? null : vdfValue(users.slice(start), 'PersonaName');
  } catch { return null; }
}
// The account that would receive an achievement now, or null when nobody is signed in.
function currentAccount() {
  const steamId = activeSteamId();
  return steamId && { name: accountName(steamId) };
}

// Throws when Steam's state cannot be read, so callers block instead of guessing.
function runningGames() {
  return new Promise((resolve, reject) => {
    execFile(system32('reg.exe'), ['query', STEAM_KEY, '/s'], { windowsHide: true, timeout: 10_000, maxBuffer: 32_000_000 }, (error, stdout) => {
      if (error) return reject(error);
      try { resolve(parseRunningGames(stdout)); } catch (parseError) { reject(parseError); }
    });
  });
}
function parseRunningGames(output) {
  const running = new Set();
  let app = null; let sawState = false;
  for (const line of output.split(/\r?\n/)) {
    if (/^HKEY_/i.test(line)) { app = /\\Steam\\Apps\\(\d+)$/i.exec(line.trim())?.[1] || null; continue; }
    const value = /^\s+(\w+)\s+REG_DWORD\s+0x([0-9a-f]+)\s*$/i.exec(line);
    if (!value) continue;
    const number = parseInt(value[2], 16);
    if (value[1] === 'RunningAppID') { sawState = true; if (number) running.add(String(number)); }
    if (app && value[1] === 'Running' && number) running.add(app);
  }
  if (!sawState) throw new Error('RunningAppID not found');
  return [...running].filter(id => !NOT_GAMES.has(id));
}

// Old games ship a steam_api without the functions steam-native.ps1 calls. Keep this list in step with it.
const STEAMWORKS = [
  /\0SteamAPI_Init(Flat|Safe)?\0/, /\0SteamAPI_Shutdown\0/, /\0SteamAPI_RunCallbacks\0/,
  /\0SteamAPI_ISteamUserStats_GetNumAchievements\0/, /\0SteamAPI_ISteamUserStats_GetAchievementName\0/, /\0SteamAPI_ISteamUserStats_GetAchievement\0/,
  /\0SteamAPI_ISteamUserStats_SetAchievement\0/, /\0SteamAPI_ISteamUserStats_StoreStats\0/,
  /\0SteamAPI_ISteamUtils_GetAppID\0/, /\0SteamAPI_ISteamUser_GetSteamID\0/,
  /\0(SteamAPI_SteamUser_v02[0-3]|SteamUser)\0/, /\0(SteamAPI_SteamUtils_v0(0[7-9]|10)|SteamUtils)\0/,
  /\0(SteamAPI_SteamUserStats_v0(0[89]|1[0-3])|SteamUserStats|SteamAPI_ISteamClient_GetISteamUserStats)\0/
];
function isCompatible(file) {
  const contents = fs.readFileSync(file, 'latin1');
  return STEAMWORKS.every(name => name.test(contents));
}

// One pass over the game folder: the Steamworks DLL to use and any anti-cheat files.
async function inspectGame(appid, games = installedGames()) {
  const game = games.get(String(appid));
  if (!game) return { installed: false, dll: null, antiCheat: [] };
  const dlls = []; const antiCheat = new Set();
  async function walk(folder, depth) {
    const entries = await fs.promises.readdir(folder, { withFileTypes: true });
    for (const entry of entries) {
      if (ANTI_CHEAT.test(entry.name)) antiCheat.add(entry.name);
      if (/^steam_api(64)?\.dll$/i.test(entry.name) && entry.isFile()) dlls.push({ file: path.join(folder, entry.name), depth, is64: /64/.test(entry.name) });
      // shortcut: folders deeper than MAX_DEPTH are not scanned, raise it if a game hides its anti-cheat further down.
      if (entry.isDirectory() && depth < MAX_DEPTH) {
        try { await walk(path.join(folder, entry.name), depth + 1); }
        catch (error) { if (error.code !== 'ENOENT') throw error; }
      }
    }
  }
  await walk(game.root, 0);
  const secondary = file => /launcher|redist|tools?[\\/]/i.test(path.relative(game.root, file)) ? 1 : 0;
  dlls.sort((a, b) => Number(b.is64) - Number(a.is64) || secondary(a.file) - secondary(b.file) || a.depth - b.depth);
  return { installed: true, dll: dlls.find(({ file }) => isCompatible(file))?.file || null, antiCheat: [...antiCheat] };
}

// Store names from Steam's own app cache. The achievement files only have internal names, such as "Kraken" for Shadow of War.
// The format is undocumented: each app starts with appid, common and name, and anything else is skipped.
let names = null;
function storeNames(root = steamRoot()) {
  const folder = path.join(root || '', 'appcache', 'appinfo');
  let version;
  try { version = `${folder}-${fs.statSync(folder).mtimeMs}`; } catch { return new Map(); }
  if (names?.version === version) return names.games;
  const games = new Map();
  for (const file of fs.readdirSync(folder)) {
    try {
      const contents = fs.readFileSync(path.join(folder, file), 'latin1');
      for (const [, appid, name] of contents.matchAll(/\x02\x01\0\0\0([\s\S]{4})\0\x02\0\0\0\x01\x03\0\0\0(?![0-9a-f]{40}\0)([^\0]{1,200})\0/g)) games.set(String(Buffer.from(appid, 'latin1').readUInt32LE(0)), Buffer.from(name, 'latin1').toString('utf8'));
    } catch { /* Steam may be rewriting this file. */ }
  }
  names = { version, games };
  return games;
}

const ART = { cover: ['library_600x900.jpg', 'library_capsule.jpg', 'header.jpg'], hero: ['library_hero.jpg'], wide: ['library_header.jpg', 'header.jpg'], logo: ['logo.png'] };
function findArt(appid, kind, root = steamRoot()) {
  if (!root || !/^\d{1,12}$/.test(String(appid)) || !Object.hasOwn(ART, kind)) return null;
  const folder = path.join(root, 'appcache', 'librarycache', String(appid));
  let files;
  try { files = fs.readdirSync(folder, { recursive: true }); } catch { return null; }
  for (const name of ART[kind]) {
    const match = files.find(file => path.basename(file) === name);
    if (match) return path.join(folder, match);
  }
  return null;
}

module.exports = { system32, steamRoot, libraryPaths, installedGames, activeAccount, activeSteamId, accountName, currentAccount, runningGames, parseRunningGames, inspectGame, storeNames, findArt };
