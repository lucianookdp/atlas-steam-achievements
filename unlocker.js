const { setTimeout: delay } = require('node:timers/promises');
const { verifyUnlock } = require('./verify-unlock');

const CHECK_MS = 5 * 60 * 1000;
const OWN_TRACE_MS = 15_000;
const FOLDER_MS = 10 * 60 * 1000;
const GLANCE_MS = 2000;

// Steam store category ids.
const SINGLE = 2, MULTI = 1, VAC = 8, MMO = 20, SPLIT_SCREEN = 24, ONLINE_PVP = 36, SHARED_PVP = 37, LAN_PVP = 47, PVP = 49, CROSS_PLATFORM = 27;
const COOP = [9, 38, 39, 48];

function fail(code, message) { return Object.assign(new Error(message), { atlasCode: code }); }

// Returns why a game is off limits, or null. Solo games with co-op are allowed; anything competitive is not.
function onlineRisk(ids) {
  const has = id => ids.includes(id);
  if (has(VAC)) return 'vac';
  if (has(MMO)) return 'mmo';
  if (has(ONLINE_PVP) || has(LAN_PVP) || (has(PVP) && !has(SHARED_PVP))) return 'pvp';
  const coop = COOP.some(has);
  if (has(MULTI) && !coop && !has(SHARED_PVP) && !has(SPLIT_SCREEN)) return 'multiplayer';
  if ((has(MULTI) || has(CROSS_PLATFORM) || coop) && !has(SINGLE)) return 'onlineOnly';
  return null;
}

// Competitive games and anti-cheat can lead to a ban, so they need their own confirmation. Anything that could not be checked stays blocked.
function isBanRisk(check) { return !check.ok && ['online', 'antiCheat'].includes(check.id) && check.reason !== 'unknown'; }

function createUnlocker({ inspectGame, installedIds = () => [], getCategories, runningGames, runNative, readAchievements, wait = delay, now = Date.now }) {
  const approved = new Map();
  const folders = new Map();
  let sharedDll = null;
  let lastNative = { appid: null, at: 0 };

  async function native(mode, appid, options) {
    try { return await runNative(mode, appid, options); }
    finally { lastNative = { appid, at: now() }; }
  }
  // Steam shows the game as running for a moment after Atlas disconnects; that trace is not a real game.
  const ownTrace = appid => lastNative.appid === appid && now() - lastNative.at < OWN_TRACE_MS;

  // Asking Windows takes about 0.2 s, so the games checked together on the home page share one answer. Sending never does.
  let glance = { at: -Infinity, running: null };
  function glanceRunning() {
    if (now() - glance.at >= GLANCE_MS) glance = { at: now(), running: runningGames() };
    return glance.running;
  }
  async function checkRunning(appid) {
    try {
      const running = await glanceRunning();
      const others = ownTrace(appid) ? running.filter(id => id !== appid) : running;
      return { id: 'running', ok: others.length === 0, reason: others.length ? 'open' : null, apps: others };
    } catch { return { id: 'running', ok: false, reason: 'unknown' }; }
  }
  async function assertIdle(appid) {
    for (;;) {
      let running;
      try { running = await runningGames(); } catch { throw fail('STATE_UNKNOWN', 'Não foi possível saber se há jogo aberto. Nada foi enviado.'); }
      if (!running.length) return;
      if (running.some(id => id !== appid) || !ownTrace(appid)) throw fail('GAME_RUNNING', 'Há um jogo da Steam aberto. Nada foi enviado.');
      await wait(1000);
    }
  }

  // steam_api is the same Valve library in every game and the App ID decides which game it speaks for,
  // so a game with an outdated copy can use the one from another installed game that passes the checks.
  async function borrowDll(appid) {
    if (sharedDll) return sharedDll;
    for (const id of installedIds()) {
      if (id === appid) continue;
      try {
        const { dll, antiCheat } = await inspectGame(id);
        if (dll && !antiCheat.length && !onlineRisk(await getCategories(id))) return sharedDll = dll;
      } catch { /* Try the next game. */ }
    }
    return null;
  }

  // Scanning a game folder is the slowest check. Browsing reuses a recent scan; connecting always scans again.
  async function scan(appid, fresh) {
    const recent = folders.get(appid);
    if (!fresh && recent && now() - recent.at < FOLDER_MS) return recent.folder;
    const folder = await inspectGame(appid);
    if (folder.installed) folders.set(appid, { folder, at: now() });
    return folder;
  }

  async function inspect(appid, fresh) {
    let folder;
    try { folder = await scan(appid, fresh); } catch { folder = { installed: true, dll: null, antiCheat: null }; }
    if (!folder.installed) return { dll: null, checks: [{ id: 'installed', ok: false, reason: 'missing' }] };
    const [store, running] = await Promise.all([
      getCategories(appid).then(ids => { const reason = onlineRisk(ids); return { id: 'online', ok: !reason, reason }; }, () => ({ id: 'online', ok: false, reason: 'unknown' })),
      checkRunning(appid)
    ]);
    const antiCheat = folder.antiCheat === null
      ? { id: 'antiCheat', ok: false, reason: 'unknown' }
      : { id: 'antiCheat', ok: folder.antiCheat.length === 0, reason: folder.antiCheat.length ? 'found' : null, files: folder.antiCheat.slice(0, 3) };
    const checks = [store, antiCheat, running];
    const dll = folder.dll || (checks.every(check => check.ok || check.id === 'running' || isBanRisk(check)) ? await borrowDll(appid) : null);
    if (folder.antiCheat && !dll && !checks.some(check => !check.ok && check.id !== 'running' && !isBanRisk(check))) checks.push({ id: 'steamworks', ok: false, reason: 'missing' });
    return { dll, checks };
  }
  async function safety(appid) {
    const { checks } = await inspect(appid, false);
    return { allowed: checks.every(check => check.ok), checks: checks.map(check => isBanRisk(check) ? { ...check, banRisk: true } : check) };
  }

  // The full check, with a new folder scan, is repeated at least every CHECK_MS while a queue runs.
  async function approvedDll(appid, banRisk) {
    const key = `${appid}-${banRisk}`;
    const recent = approved.get(key);
    if (recent && now() - recent.at < CHECK_MS) return recent.dll;
    approved.delete(key);
    const { dll, checks } = await inspect(appid, true);
    const blocked = checks.find(check => !check.ok && check.id !== 'running' && !(banRisk && isBanRisk(check)));
    if (blocked) throw blocked.id === 'installed' || blocked.id === 'steamworks'
      ? fail('DLL_UNAVAILABLE', 'O jogo precisa estar instalado, e algum jogo instalado precisa ter uma biblioteca da Steam compatível.')
      : fail('UNSAFE_GAME', 'Este jogo está bloqueado para desbloqueio.');
    approved.set(key, { dll, at: now() });
    return dll;
  }

  async function unlock(appid, id, steamId, onSubmitted = () => {}, banRisk = false) {
    const achievement = readAchievements(appid).find(item => item.id === id);
    if (!achievement) throw fail('UNKNOWN_ACHIEVEMENT', 'Conquista desconhecida para este jogo. Nada foi enviado.');
    if (achievement.protected) throw fail('PROTECTED', 'Conquista protegida pelo jogo. Nada foi enviado.');
    const dll = await approvedDll(appid, banRisk);
    await assertIdle(appid);
    const result = await native('unlock', appid, { dll, ids: [id], expectedSteamId: steamId });
    const count = result.submitted?.length || 0;
    onSubmitted(count);
    if (!count || result.stored) return { alreadyUnlocked: !count, status: 'confirmed' };
    // Older libraries cannot report Steam's answer, so the result is read back in a second connection.
    const { status } = await verifyUnlock({ appid, steamId, id, wait, readState: () => native('probe', appid, { dll }) });
    return { alreadyUnlocked: false, status };
  }

  return { safety, unlock };
}

module.exports = { createUnlocker, onlineRisk, fail };
