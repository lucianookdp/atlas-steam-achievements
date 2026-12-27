const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { execFile } = require('node:child_process');
const steam = require('./steam-client');
const { system32 } = steam;
const { readGame, readLibrary } = require('./steam-schema');
const { getRarity, getCategories, getName, getIcon } = require('./store-info');
const { runNative } = require('./steam-native');
const { createUnlocker, fail } = require('./unlocker');
const { createQueue, authorizeQueue } = require('./queue');
const { createActivityLog, classifyError, hashId } = require('./activity-log');

const ROOT = __dirname;
const PORT = 47621;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const READ_ONLY = process.env.ATLAS_READ_ONLY === '1';
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png' };
const RECENT = 8;
const HISTORY = 200;
const MAX_BODY = 1_000_000;
const PAGES = { '/': 'index.html', '/index.html': 'index.html', '/app.js': 'app.js', '/styles.css': 'styles.css', '/icon.svg': 'icon.svg' };
const activityLog = createActivityLog(ROOT);

const unlocker = createUnlocker({
  inspectGame: steam.inspectGame,
  installedIds: () => [...steam.installedGames().keys()],
  getCategories,
  runningGames: steam.runningGames,
  runNative,
  readAchievements: appid => readGame(steam.steamRoot(), steam.activeAccount(), appid, 'en')?.achievements || []
});

const queue = createQueue({ unlock: unlocker.unlock, account: steam.activeSteamId, record: activityLog.record });

// The log keeps a hash instead of the achievement, so names are matched against Steam's own list.
function history(lang) {
  const games = new Map();
  const find = (appid, hash) => {
    if (!games.has(appid)) games.set(appid, new Map(readGame(steam.steamRoot(), steam.activeAccount(), appid, lang)?.achievements.map(item => [hashId(item.id), item])));
    return games.get(appid).get(hash);
  };
  return activityLog.history(HISTORY).map(({ achievementHash, ...entry }) => {
    const item = find(entry.appid, achievementHash);
    return { ...entry, name: item?.name || null, icon: item?.icon || '' };
  });
}

function library(lang = 'en') {
  const root = steam.steamRoot();
  const cached = readLibrary(root, steam.activeAccount(), lang);
  const installed = steam.installedGames();
  const names = steam.storeNames(root);
  const games = [];
  for (const appid of new Set([...cached.keys(), ...installed.keys()])) {
    const game = cached.get(appid);
    if (game ? !game.total : !installed.has(appid)) continue;
    const official = installed.get(appid)?.name || names.get(appid);
    games.push({ appid, name: official || game?.name || `App ${appid}`, official: Boolean(official), installed: installed.has(appid), total: game?.total || 0, unlocked: game?.unlocked || 0 });
  }
  const recent = [...cached.values()].flatMap(game => game.dated).sort((a, b) => b.time - a.time).slice(0, RECENT);
  return { steamFound: Boolean(root), readOnly: READ_ONLY, account: steam.currentAccount(), games, recent };
}

function send(res, status, body, type = 'application/json; charset=utf-8', cache = 'no-store') {
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': cache,
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY'
  });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function sendError(res, status, error) { send(res, status, { error: error.message, code: classifyError(error) }); }
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = ''; let failed = false;
    req.setEncoding('utf8');
    req.on('data', chunk => {
      body += chunk;
      if (body.length > MAX_BODY && !failed) { failed = true; reject(new Error('Requisição grande demais.')); req.destroy(); }
    });
    req.on('end', () => { if (failed) return; try { resolve(JSON.parse(body)); } catch { reject(new Error('JSON inválido.')); } });
    req.on('error', reject);
  });
}
async function handleQueue(req, res, stop) {
  if (READ_ONLY) return sendError(res, 403, fail('READ_ONLY', 'Modo somente leitura ativo.'));
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return send(res, 415, { error: 'Use application/json.' });
  try {
    const body = await readJson(req);
    if (stop) queue.stop();
    else {
      const request = authorizeQueue(body);
      // The page shows the account it will use; if another one signed in since then, nothing is sent.
      if ((steam.currentAccount()?.name ?? null) !== (body.account ?? null)) throw fail('ACCOUNT_CHANGED', 'A conta Steam mudou. Nada foi enviado.');
      queue.start(request);
    }
    send(res, 200, { queue: queue.view() });
  } catch (error) { if (!res.destroyed) sendError(res, 400, error); }
}

function handle(req, res) {
  if (req.headers.host !== `127.0.0.1:${PORT}` || (req.headers.origin && req.headers.origin !== ORIGIN)) return send(res, 403, { error: 'Origem não permitida.' });
  // Any website can request a malformed address, such as "//", so it must not reach new URL().
  if (!URL.canParse(req.url, ORIGIN)) return send(res, 400, { error: 'Endereço inválido.' });
  const url = new URL(req.url, ORIGIN);
  // Another site must not learn which games are here by loading these addresses.
  if (url.pathname.startsWith('/api/') && !['same-origin', 'none', undefined].includes(req.headers['sec-fetch-site'])) return send(res, 403, { error: 'Origem não permitida.' });
  if (req.method === 'POST' && ['/api/queue', '/api/queue/stop'].includes(url.pathname)) return handleQueue(req, res, url.pathname.endsWith('/stop'));
  if (req.method !== 'GET') return send(res, 405, { error: 'Método não permitido' });

  const lang = url.searchParams.get('lang') === 'pt' ? 'pt' : 'en';
  if (url.pathname === '/api/library') return send(res, 200, library(lang));
  if (url.pathname === '/api/queue') return send(res, 200, { readOnly: READ_ONLY, queue: queue.view() });
  if (url.pathname === '/api/history') return send(res, 200, { history: history(lang) });
  if (url.pathname.startsWith('/api/')) {
    const appid = url.searchParams.get('appid') || '';
    if (!/^\d{1,12}$/.test(appid)) return send(res, 400, { error: 'App ID inválido' });
    if (url.pathname === '/api/achievements') {
      const game = readGame(steam.steamRoot(), steam.activeAccount(), appid, lang);
      return send(res, 200, { achievements: game?.achievements || [] });
    }
    if (url.pathname === '/api/art') {
      const file = steam.findArt(appid, url.searchParams.get('kind'));
      return file ? send(res, 200, fs.readFileSync(file), MIME[path.extname(file)], 'private, max-age=86400') : send(res, 404, { error: 'Não encontrado' });
    }
    if (url.pathname === '/api/icon') return getIcon(appid, url.searchParams.get('file') || '').then(image => send(res, 200, image, MIME['.jpg'], 'private, max-age=604800'), error => sendError(res, 404, error));
    const lookup = { '/api/rarity': getRarity, '/api/name': getName, '/api/safety': unlocker.safety }[url.pathname];
    if (lookup) return lookup(appid).then(result => send(res, 200, result), error => sendError(res, 502, error));
  }
  const filename = PAGES[url.pathname];
  if (!filename) return send(res, 404, { error: 'Não encontrado' });
  try { return send(res, 200, fs.readFileSync(path.join(ROOT, filename)), MIME[path.extname(filename)]); }
  catch { return send(res, 500, { error: 'Falha ao abrir arquivo' }); }
}
// An unexpected error answers that request instead of closing Atlas and stopping the queue.
const server = http.createServer((req, res) => {
  try { handle(req, res); } catch (error) {
    console.error('Unexpected error:', error.message);
    if (!res.headersSent) sendError(res, 500, error);
  }
});

function openBrowser() {
  if (process.platform === 'win32' && process.env.ATLAS_NO_BROWSER !== '1') execFile(system32('cmd.exe'), ['/c', 'start', '', ORIGIN], { windowsHide: true });
}
// Opening Atlas twice shows the one already running, unless it is in the other mode.
async function showRunningAtlas() {
  const running = await fetch(`${ORIGIN}/api/queue`, { signal: AbortSignal.timeout(3000) }).then(response => response.json()).catch(() => null);
  if (running?.readOnly === READ_ONLY) {
    console.log('Atlas was already open.');
    return openBrowser();
  }
  console.error(typeof running?.readOnly === 'boolean' ? 'Atlas is already open in the other mode. Close its window and open this file again.' : `Port ${PORT} is in use. Close the previous Atlas window and open this file again.`);
  process.exitCode = 1;
}

if (require.main === module) {
  server.on('error', error => {
    if (error.code === 'EADDRINUSE') return showRunningAtlas();
    console.error('Could not open Atlas:', error.message);
    process.exitCode = 1;
  });
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`Atlas is ready at ${ORIGIN}`);
    openBrowser();
  });
}
module.exports = { server, library, READ_ONLY };
