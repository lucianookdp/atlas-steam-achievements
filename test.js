const assert = require('node:assert/strict');
const fs = require('node:fs');
process.env.ATLAS_READ_ONLY = '1';
const { COPY, parseIntervalConfig, chooseIntervalMs, formatCountdown, queueMinutes, readiness, sortGames, sortAchievements } = require('./app');
const { parseKeyValues, achievementsFromSchema, readLibrary } = require('./steam-schema');
const { server, READ_ONLY } = require('./server');
const { getRarity, parseCategories } = require('./store-info');
const { createUnlocker, onlineRisk } = require('./unlocker');
const { installedGames, parseRunningGames, inspectGame, storeNames, findArt, accountName } = require('./steam-client');
const { validateIds, runNative } = require('./steam-native');
const { createQueue, authorizeQueue } = require('./queue');
const { verifyUnlock } = require('./verify-unlock');
const { createActivityLog, safeEvent, classifyError, hashId } = require('./activity-log');
const os = require('node:os');
const path = require('node:path');

function str(value) { return Buffer.from(`${value}\0`, 'utf8'); }
function field(type, key, value) { return Buffer.concat([Buffer.from([type]), str(key), value]); }
function object(key, children) { return field(0, key, Buffer.concat([...children, Buffer.from([8])])); }
const display = object('display', [
  object('name', [field(1, 'brazilian', str('Conquista de teste'))]),
  object('desc', [field(1, 'english', str('Test description'))])
]);
const achievement = object('0', [field(1, 'name', str('ACH_TEST')), display]);
const bits = object('bits', [achievement]);
const stat = object('1', [bits]);
const stats = object('stats', [stat]);
const sample = Buffer.concat([object('123', [stats]), Buffer.from([8])]);
const catalog = achievementsFromSchema(parseKeyValues(sample), '123');
assert.deepEqual(catalog, [{ id: 'ACH_TEST', name: 'Conquista de teste', description: 'Test description', hidden: false, protected: false, icon: '', unlocked: false, time: null }]);
assert.equal(achievementsFromSchema(parseKeyValues(sample), '123', 'en')[0].name, 'Conquista de teste');
assert.deepEqual(achievementsFromSchema({ '123': { stats: { '1': { bits: { '0': { name: '781', display: { name: { english: 1 }, desc: { english: 'Open level 1' } } } } } } } }, '123'), [{ id: '781', name: '1', description: 'Open level 1', hidden: false, protected: false, icon: '', unlocked: false, time: null }]);
const progressSchema = { '9': { stats: { '1': { bits: { '0': { name: 'A' }, '31': { name: 'B' }, '2': { name: 'C', permission: 2 }, '3': { name: 'D', permission: '1' } } } } } };
const progress = achievementsFromSchema(progressSchema, '9', 'en', { '1': { data: -2147483648, AchievementTimes: { '31': 1700000000 } } });
assert.deepEqual(progress.map(a => [a.id, a.unlocked, a.time, a.protected]).sort(), [['A', false, null, false], ['B', true, 1700000000, false], ['C', false, null, true], ['D', false, null, true]]);
assert.deepEqual(validateIds(['ACH_ONE']), ['ACH_ONE']);
assert.throws(() => validateIds(['ACH_ONE', 'ACH_TWO']), /uma conquista/);
assert.throws(() => validateIds(['ACH\0BAD']), /inválido/);
const order = { appid: '1086940', ids: ['ACH_ONE', 'ACH_TWO'], seconds: 60 };
assert.throws(() => authorizeQueue(order), /Confirmação/);
assert.deepEqual(authorizeQueue({ ...order, confirmation: 'ASSUMO O RISCO' }), { ...order, banRisk: false });
assert.equal(authorizeQueue({ ...order, confirmation: 'ASSUMO O RISCO', banRisk: 'yes' }).banRisk, false);
for (const wrong of [{ ids: [] }, { ids: ['A', 'A'] }, { ids: ['A\0'] }, { ids: 'A' }, { seconds: -1 }, { seconds: 1.5 }, { seconds: 4000 }, { appid: '../1' }]) assert.throws(() => authorizeQueue({ ...order, confirmation: 'ASSUMO O RISCO', ...wrong }), /inválid/);
assert.equal(READ_ONLY, true);
function localRequest(method, url, headers) {
  let status; let sentHeaders; let body;
  server.emit('request', { method, url, headers }, {
    writeHead(code, responseHeaders) { status = code; sentHeaders = responseHeaders; },
    end(payload) { body = payload; }
  });
  return { status, headers: sentHeaders, body };
}
const deniedWrite = localRequest('POST', '/api/queue', { host: '127.0.0.1:47621' });
assert.equal(deniedWrite.status, 403);
assert.match(deniedWrite.headers['Content-Security-Policy'], /script-src 'self'/);
assert.equal(deniedWrite.headers['X-Frame-Options'], 'DENY');
assert.equal(localRequest('GET', '/', { host: 'evil.example' }).status, 403);
// These used to close Atlas, and any website could send them.
for (const url of ['//', 'http://[/']) assert.equal(localRequest('GET', url, { host: '127.0.0.1:47621' }).status, 400);
for (const url of ['/server.js', '/%2e%2e/server.js', '/logs/atlas-events.jsonl', '/.git/config']) assert.equal(localRequest('GET', url, { host: '127.0.0.1:47621' }).status, 404);
assert.deepEqual([...readLibrary(path.join(__dirname, 'nowhere'), null, 'en')], []);
assert.equal(localRequest('GET', '/', { host: '127.0.0.1:47621', origin: 'https://evil.example' }).status, 403);
assert.equal(localRequest('POST', '/api/queue/stop', { host: '127.0.0.1:47621' }).status, 403);
assert.equal(localRequest('GET', '/api/art?appid=1&kind=cover', { host: '127.0.0.1:47621', 'sec-fetch-site': 'cross-site' }).status, 403);
assert.equal(localRequest('GET', '/api/art?appid=../1&kind=cover', { host: '127.0.0.1:47621' }).status, 400);
assert.deepEqual(Object.keys(COPY.pt).sort(), Object.keys(COPY.en).sort());
assert.equal(chooseIntervalMs(parseIntervalConfig({ mode: '0' })), 0);
assert.equal(chooseIntervalMs(parseIntervalConfig({ mode: '5' })), 5_000);
assert.equal(chooseIntervalMs(parseIntervalConfig({ mode: '60' })), 60_000);
assert.equal(chooseIntervalMs(parseIntervalConfig({ mode: 'custom', customSeconds: '90' })), 90_000);
assert.throws(() => parseIntervalConfig({ mode: 'custom', customSeconds: '0' }), /Intervalo inválido/);
assert.throws(() => parseIntervalConfig({ mode: 'random' }), /Intervalo inválido/);
assert.equal(formatCountdown(60_000), '1:00');
assert.equal(Math.round(queueMinutes(63, 60)), 62);
assert.ok(queueMinutes(1, 300) < 1);
assert.equal(readiness([{ id: 'online', ok: true }, { id: 'running', ok: false, reason: 'open' }]), 'ready');
assert.equal(readiness([{ id: 'online', ok: false, reason: 'vac', banRisk: true }]), 'risky');
assert.equal(readiness([{ id: 'online', ok: false, reason: 'vac', banRisk: true }, { id: 'steamworks', ok: false, reason: 'missing' }]), null);
assert.equal(readiness([{ id: 'online', ok: false, reason: 'unknown' }]), null);
assert.equal(readiness([]), null);
const shelf = [{ name: 'Done', unlocked: 5, total: 5 }, { name: 'Half', unlocked: 5, total: 10 }, { name: 'Near', unlocked: 9, total: 10 }, { name: 'None', unlocked: 0, total: 0 }];
assert.deepEqual(sortGames(shelf, 'closest').slice(0, 2).map(game => game.name), ['Near', 'Half']);
assert.deepEqual(sortAchievements([{ id: 'x' }, { id: 'a' }, { id: 'b' }], 'rare', { a: 50, b: 2 }).map(item => item.id), ['b', 'a', 'x']);
const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
for (const [, key] of source.matchAll(/\btr\('([^']+)'/g)) assert.ok(COPY.pt[key], `Missing translation: ${key}`);
assert.equal(classifyError(new Error('StoreStats falhou')), 'STORE_FAILED');
const sanitized = safeEvent({ action: 'unlock', stage: 'finished', operation: 'test', appid: '2784470', achievementId: 'ACH_TEST', result: 'confirmed', steamId: '76561190000000001', password: 'secret', error: 'raw error' });
assert.equal(sanitized.appid, '2784470');
assert.equal(sanitized.achievementHash.length, 16);
assert.ok(!JSON.stringify(sanitized).includes('ACH_TEST'));
assert.ok(!JSON.stringify(sanitized).includes('76561190000000001'));
assert.ok(!JSON.stringify(sanitized).includes('secret'));
const logRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-log-test-'));
try {
  const log = createActivityLog(logRoot);
  log.record({ action: 'probe', stage: 'finished', operation: 'test', appid: '2784470', count: 50 });
  const lines = fs.readFileSync(log.file, 'utf8').trim().split('\n');
  assert.equal(lines.length, 1);
  const sendEvent = (operation, stage, extra) => log.record({ action: 'unlock', operation, stage, appid: '10', achievementId: 'ACH_TEST', ...extra });
  sendEvent('one', 'started'); sendEvent('one', 'submitted'); sendEvent('one', 'finished', { result: 'confirmed' });
  sendEvent('two', 'started'); sendEvent('two', 'failed', { errorCode: 'GAME_RUNNING' });
  sendEvent('three', 'started');
  assert.deepEqual(log.history(10).map(entry => [entry.result, entry.errorCode, entry.achievementHash === hashId('ACH_TEST')]), [[null, null, true], [null, 'GAME_RUNNING', true], ['confirmed', null, true]]);
  assert.equal(log.history(1).length, 1);
  assert.equal(JSON.parse(lines[0]).count, 50);
} finally {
  fs.unlinkSync(path.join(logRoot, 'logs', 'atlas-events.jsonl'));
  fs.rmdirSync(path.join(logRoot, 'logs'));
  fs.rmdirSync(logRoot);
}
const html = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
for (const [, key] of html.matchAll(/data-i18n(?:-placeholder|-aria)?="([^"]+)"/g)) assert.ok(COPY.pt[key], `Missing translation: ${key}`);
console.log('Leitura de schema e limites HTTP locais: OK');

(async () => {
  const identity = { appId: 799070, steamId: '76561190000000001' };
  const wait = async () => {};
  const confirmed = await verifyUnlock({ appid: '799070', steamId: identity.steamId, id: 'ACH_A', readState: async () => ({ ...identity, achievements: { ACH_A: true } }), wait });
  assert.equal(confirmed.status, 'confirmed');
  let reads = 0;
  const pending = await verifyUnlock({ appid: '799070', steamId: identity.steamId, id: 'ACH_A', readState: async () => { reads++; return { ...identity, achievements: { ACH_A: false } }; }, wait });
  assert.equal(pending.status, 'pending');
  assert.equal(reads, 2);
  const switched = await verifyUnlock({ appid: '799070', steamId: identity.steamId, id: 'ACH_A', readState: async () => ({ ...identity, steamId: '76561190000000002', achievements: { ACH_A: true } }), wait });
  assert.equal(switched.status, 'unverified');
  assert.equal(switched.achievements, undefined);
  console.log('Releitura após envio: OK');
  // Real store categories: CS2, PUBG, Baldur's Gate 3, Far Cry 4, Kingdom Come, Wallpaper Engine.
  assert.equal(onlineRisk([1, 27, 29, 8, 15]), 'vac');
  assert.equal(onlineRisk([1, 49, 36, 15]), 'pvp');
  assert.equal(onlineRisk([2, 1, 9, 38, 48, 27, 22]), null);
  assert.equal(onlineRisk([2, 1, 9, 22, 18]), null);
  assert.equal(onlineRisk([2, 22, 28]), null);
  assert.equal(onlineRisk([22, 29, 51]), null);
  assert.equal(onlineRisk([2, 1, 20]), 'mmo');
  assert.equal(onlineRisk([2, 1, 22]), 'multiplayer');
  assert.equal(onlineRisk([1, 9, 38]), 'onlineOnly');
  assert.equal(onlineRisk([2, 1, 49, 37, 24]), null);
  assert.throws(() => parseCategories({ 5: { success: false } }, '5'), /loja/);
  assert.throws(() => parseCategories({ 5: { success: true, data: [] } }, '5'), /loja/);

  const key = 'HKEY_CURRENT_USER\\Software\\Valve\\Steam';
  const registry = (app, running) => [key, `    RunningAppID    REG_DWORD    ${app}`, '', `${key}\\Apps\\379430`, `    Running    REG_DWORD    ${running}`, `${key}\\Apps\\431960`, '    Running    REG_DWORD    0x1'].join('\r\n');
  assert.deepEqual(parseRunningGames(registry('0x0', '0x0')), []);
  assert.deepEqual(parseRunningGames(registry('0x0', '0x1')), ['379430']);
  assert.deepEqual(parseRunningGames(registry('0x2da', '0x1')).sort(), ['379430', '730']);
  assert.throws(() => parseRunningGames('nothing useful'), /RunningAppID/);

  const disk = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-disk-test-'));
  try {
    const game = path.join(disk, 'steamapps', 'common', 'Game');
    fs.mkdirSync(path.join(game, 'Launcher'), { recursive: true });
    fs.mkdirSync(path.join(game, 'Bin', 'Win64Shared'), { recursive: true });
    const functions = ['SteamAPI_InitFlat', 'SteamAPI_Shutdown', 'SteamAPI_RunCallbacks', ...['GetNumAchievements', 'GetAchievementName', 'GetAchievement', 'SetAchievement', 'StoreStats'].map(name => `SteamAPI_ISteamUserStats_${name}`), 'SteamAPI_ISteamUtils_GetAppID', 'SteamAPI_ISteamUser_GetSteamID', 'SteamAPI_SteamUser_v023', 'SteamAPI_SteamUtils_v010', 'SteamAPI_SteamUserStats_v013'];
    const library = names => names.map(name => `\0${name}\0`).join('');
    fs.writeFileSync(path.join(game, 'Launcher', 'steam_api64.dll'), library(functions));
    fs.writeFileSync(path.join(game, 'Bin', 'Win64Shared', 'steam_api64.dll'), library(functions));
    fs.writeFileSync(path.join(game, 'steam_api64.dll'), library(['SteamAPI_Init', 'SteamAPI_Shutdown', 'SteamAPI_RunCallbacks', 'SteamUserStats', 'SteamUser', 'SteamUtils']));
    fs.writeFileSync(path.join(disk, 'steamapps', 'appmanifest_10.acf'), '"AppState" { "name" "Game" "installdir" "Game" }');
    fs.writeFileSync(path.join(disk, 'steamapps', 'appmanifest_11.acf'), '"AppState" { "name" "Bad" "installdir" "..\\\\Out" }');
    const games = installedGames([disk]);
    assert.deepEqual([...games.keys()], ['10']);
    const clean = await inspectGame('10', games);
    assert.match(clean.dll, /Win64Shared/);
    assert.deepEqual(clean.antiCheat, []);
    fs.mkdirSync(path.join(game, 'Bin', 'BattlEye'));
    assert.deepEqual((await inspectGame('10', games)).antiCheat, ['BattlEye']);
    assert.equal((await inspectGame('99', games)).installed, false);
    const art = path.join(disk, 'appcache', 'librarycache', '10', 'abc');
    fs.mkdirSync(art, { recursive: true });
    fs.writeFileSync(path.join(art, 'library_hero.jpg'), '');
    assert.equal(findArt('10', 'hero', disk), path.join(art, 'library_hero.jpg'));
    assert.equal(findArt('10', 'cover', disk), null);
    assert.equal(findArt('10', 'logo', disk), null);
    assert.equal(findArt('10', 'constructor', disk), null);
    assert.equal(storeNames(disk).size, 0);
    fs.mkdirSync(path.join(disk, 'appcache', 'appinfo'));
    const appid = Buffer.alloc(4); appid.writeUInt32LE(356190);
    fs.writeFileSync(path.join(disk, 'appcache', 'appinfo', 'appinfo_00.vdf'), Buffer.concat([Buffer.from('junk\x02\x01\0\0\0', 'latin1'), appid, Buffer.from('\0\x02\0\0\0\x01\x03\0\0\0', 'latin1'), str('Terra-média™')]));
    assert.equal(storeNames(disk).get('356190'), 'Terra-média™');
    const entry = (id, text) => { const number = Buffer.alloc(4); number.writeUInt32LE(id); return Buffer.concat([Buffer.from('\x02\x01\0\0\0', 'latin1'), number, Buffer.from('\0\x02\0\0\0\x01\x03\0\0\0', 'latin1'), str(text)]); };
    fs.writeFileSync(path.join(disk, 'appcache', 'appinfo', 'appinfo_01.vdf'), entry(220, '85c721efacb1b0903fa11e993291c33da8f643d1'));
    fs.utimesSync(path.join(disk, 'appcache', 'appinfo'), 1, 1);
    assert.equal(storeNames(disk).has('220'), false);

    // Shows the profile name of the right account, never the login name.
    assert.equal(accountName('76561190000000002', disk), null);
    fs.mkdirSync(path.join(disk, 'config'));
    const user = (id, login, persona) => '\t"' + id + '"\n\t{\n\t\t"AccountName"\t\t"' + login + '"\n\t\t"PersonaName"\t\t"' + persona + '"\n\t}\n';
    fs.writeFileSync(path.join(disk, 'config', 'loginusers.vdf'), '"users"\n{\n' + user('76561190000000001', 'login1', 'First') + user('76561190000000002', 'login2', 'João } 2') + '}\n');
    assert.equal(accountName('76561190000000002', disk), 'João } 2');
    assert.equal(accountName('76561190000000003', disk), null);
  } finally { fs.rmSync(disk, { recursive: true }); }

  const STEAM_ID = '76561190000000001';
  const setup = overrides => {
    const sent = []; const modes = []; const unlocked = { A: false, B: false, P: false };
    let clock = 0;
    const deps = {
      inspectGame: async () => ({ installed: true, dll: 'steam_api64.dll', antiCheat: [] }),
      getCategories: async () => [2, 22],
      runningGames: async () => [],
      readAchievements: () => [{ id: 'A' }, { id: 'B' }, { id: 'P', protected: true }],
      runNative: async (mode, appid, { ids }) => {
        modes.push(mode);
        if (mode === 'unlock') { sent.push(ids[0]); unlocked[ids[0]] = true; }
        return { appId: 10, steamId: STEAM_ID, achievements: { ...unlocked }, submitted: ids, stored: true };
      },
      wait: async ms => { clock += ms; }, now: () => clock, ...overrides
    };
    const { safety, unlock } = createUnlocker(deps);
    return { safety, unlock: (appid, id, banRisk) => unlock(appid, id, STEAM_ID, undefined, banRisk), sent, modes, advance: ms => { clock += ms; } };
  };
  const rejects = (promise, code) => assert.rejects(promise, error => error.atlasCode === code);

  const good = setup();
  assert.equal((await good.safety('10')).allowed, true);
  assert.equal((await good.unlock('10', 'A')).status, 'confirmed');
  assert.equal((await good.unlock('10', 'B')).status, 'confirmed');
  await rejects(good.unlock('10', 'P'), 'PROTECTED');
  await rejects(good.unlock('10', 'NOPE'), 'UNKNOWN_ACHIEVEMENT');
  assert.deepEqual(good.modes, ['unlock', 'unlock'], 'one connection per achievement');

  // Without Steam's own answer the result is read back, and a missing achievement is never reported as confirmed.
  const readBack = achieved => setup({ runNative: async mode => ({ appId: 10, steamId: STEAM_ID, achievements: { A: achieved }, submitted: mode === 'unlock' ? ['A'] : [] }) });
  assert.equal((await readBack(true).unlock('10', 'A')).status, 'confirmed');
  assert.equal((await readBack(false).unlock('10', 'A')).status, 'pending');

  for (const [code, overrides] of [
    ['UNSAFE_GAME', { getCategories: async () => [1, 8] }],
    ['UNSAFE_GAME', { getCategories: async () => { throw new Error('offline'); } }],
    ['UNSAFE_GAME', { inspectGame: async () => ({ installed: true, dll: 'x', antiCheat: ['BattlEye'] }) }],
    ['UNSAFE_GAME', { inspectGame: async () => { throw new Error('EACCES'); } }],
    ['DLL_UNAVAILABLE', { inspectGame: async () => ({ installed: false, dll: null, antiCheat: [] }) }],
    ['DLL_UNAVAILABLE', { inspectGame: async () => ({ installed: true, dll: null, antiCheat: [] }) }],
    ['GAME_RUNNING', { runningGames: async () => ['730'] }],
    ['GAME_RUNNING', { runningGames: async () => ['10'] }],
    ['STATE_UNKNOWN', { runningGames: async () => { throw new Error('reg'); } }]
  ]) {
    let touched = 0;
    const blocked = setup({ ...overrides, runNative: async () => { touched++; } });
    assert.equal((await blocked.safety('10')).allowed, false);
    await rejects(blocked.unlock('10', 'A'), code);
    assert.equal(touched, 0, `${code} must not reach Steam`);
  }

  // Accepting the ban warning opens competitive games and anti-cheat, and nothing else.
  const vac = setup({ getCategories: async () => [1, 8] });
  assert.equal((await vac.safety('10')).checks[0].banRisk, true);
  assert.equal((await vac.unlock('10', 'A', true)).status, 'confirmed');
  await rejects(vac.unlock('10', 'B'), 'UNSAFE_GAME');
  await rejects(vac.unlock('10', 'P', true), 'PROTECTED');
  const guarded = setup({ inspectGame: async () => ({ installed: true, dll: 'x', antiCheat: ['BattlEye'] }) });
  assert.equal((await guarded.unlock('10', 'A', true)).status, 'confirmed');
  for (const [code, overrides] of [
    ['UNSAFE_GAME', { getCategories: async () => { throw new Error('offline'); } }],
    ['UNSAFE_GAME', { inspectGame: async () => { throw new Error('EACCES'); } }],
    ['GAME_RUNNING', { getCategories: async () => [1, 8], runningGames: async () => ['10'] }],
    ['STATE_UNKNOWN', { runningGames: async () => { throw new Error('reg'); } }]
  ]) {
    const refused = setup(overrides);
    await rejects(refused.unlock('10', 'A', true), code);
    assert.deepEqual(refused.sent, []);
  }

  // Kingdom Come ships an outdated library: borrow one, but never from a game that fails the checks.
  const folders = { 10: { dll: null, antiCheat: [] }, 20: { dll: 'eac', antiCheat: ['EasyAntiCheat'] }, 30: { dll: 'vac', antiCheat: [] }, 40: { dll: 'clean', antiCheat: [] } };
  const used = [];
  const borrow = ids => setup({ installedIds: () => ids, inspectGame: async id => ({ installed: true, ...folders[id] }), getCategories: async id => id === '30' ? [1, 8] : [2], runNative: async (mode, appid, { dll }) => { used.push(dll); return { stored: true, submitted: ['A'] }; } });
  await borrow(['10', '20', '30', '40']).unlock('10', 'A');
  assert.deepEqual(used, ['clean']);
  await rejects(borrow(['10', '20', '30']).unlock('10', 'A'), 'DLL_UNAVAILABLE');

  // Browsing may reuse a scan, but anti-cheat added since then must still stop the connection.
  let scans = 0; let added = [];
  const rescanned = setup({ inspectGame: async () => { scans++; return { installed: true, dll: 'x', antiCheat: added }; } });
  await rescanned.safety('10'); await rescanned.safety('10');
  assert.equal(scans, 1);
  added = ['EasyAntiCheat'];
  await rejects(rescanned.unlock('10', 'A'), 'UNSAFE_GAME');
  added = [];
  await rescanned.unlock('10', 'A');
  added = ['EasyAntiCheat'];
  rescanned.advance(6 * 60 * 1000);
  await rejects(rescanned.unlock('10', 'B'), 'UNSAFE_GAME');

  // The shared answer is only for browsing: a game opened a moment later still stops the send.
  let asked = 0; let started = [];
  const shared = setup({ runningGames: async () => { asked++; return started; } });
  await shared.safety('10'); await shared.safety('20');
  assert.equal(asked, 1);
  started = ['730'];
  await rejects(shared.unlock('10', 'A'), 'GAME_RUNNING');
  shared.advance(3000);
  assert.equal((await shared.safety('10')).allowed, false);

  // A game opened in the middle of a queue stops it; Atlas's own trace only delays it.
  let open = [];
  const interrupted = setup({ runningGames: async () => open });
  await interrupted.unlock('10', 'A');
  open = ['730'];
  await rejects(interrupted.unlock('10', 'B'), 'GAME_RUNNING');
  let trace = 0;
  const own = setup({ runningGames: async () => trace-- > 0 ? ['10'] : [] });
  await own.unlock('10', 'A'); trace = 2;
  assert.equal((await own.unlock('10', 'B')).status, 'confirmed');
  const stuck = setup({ runningGames: async () => open });
  open = []; await stuck.unlock('10', 'A'); open = ['10'];
  await rejects(stuck.unlock('10', 'B'), 'GAME_RUNNING');
  assert.deepEqual([interrupted.sent, stuck.sent], [['A'], ['A']]);
  console.log('Travas contra envio arriscado: OK');

  const line = overrides => {
    const events = []; const waits = []; let clock = 0;
    const queue = createQueue({ unlock: async () => ({ status: 'confirmed' }), account: () => STEAM_ID, record: event => events.push(event), now: () => clock, wait: async ms => { waits.push(ms); clock += ms; }, ...overrides });
    return { queue, events, waits };
  };
  const work = { appid: '10', ids: ['A', 'B', 'C'], seconds: 60 };
  const accounts = new Set();
  const full = line({ unlock: async (appid, id, steamId) => { accounts.add(steamId); return { status: 'confirmed' }; } });
  const running = full.queue.start(work);
  assert.throws(() => full.queue.start(work), error => error.atlasCode === 'BUSY');
  await running;
  assert.equal(full.queue.view().status, 'done');
  assert.deepEqual(Object.keys(full.queue.view().confirmed), ['A', 'B', 'C']);
  assert.deepEqual([full.waits, [...accounts]], [[60_000, 60_000], [STEAM_ID]]);
  assert.deepEqual(full.events.map(event => event.stage), ['started', 'finished', 'started', 'finished', 'started', 'finished']);
  const doubtful = line({ unlock: async (appid, id) => ({ status: id === 'B' ? 'pending' : 'confirmed' }) });
  await doubtful.queue.start(work);
  assert.deepEqual([doubtful.queue.view().status, doubtful.queue.view().current], ['uncertain', 'B']);
  const broken = line({ unlock: async () => { throw Object.assign(new Error('x'), { atlasCode: 'GAME_RUNNING' }); } });
  await broken.queue.start(work);
  assert.deepEqual([broken.queue.view().status, broken.queue.view().error, broken.events.length], ['failed', 'GAME_RUNNING', 2]);
  let halted; let sends = 0;
  halted = line({ unlock: async () => { sends++; halted.queue.stop(); return { status: 'confirmed' }; } });
  await halted.queue.start(work);
  assert.deepEqual([halted.queue.view().status, sends], ['stopped', 1]);
  let reached = false;
  const unlogged = line({ record: () => { throw new Error('disk full'); }, unlock: async () => { reached = true; } });
  await unlogged.queue.start(work);
  assert.deepEqual([unlogged.queue.view().status, reached], ['failed', false]);
  assert.throws(() => line({ account: () => null }).queue.start(work), error => error.atlasCode === 'STEAM_INIT_FAILED');
  console.log('Fila de envio: OK');

  // Compiles the connector and checks that a library not signed by Valve is never loaded.
  if (process.platform === 'win32') {
    await assert.rejects(runNative('unlock', '480', { dll: path.join(process.env.SystemRoot, 'System32', 'version.dll'), ids: ['A'], expectedSteamId: STEAM_ID }), error => classifyError(error) === 'DLL_UNTRUSTED');
    console.log('Conector da Steam compila e recusa biblioteca estranha: OK');
  }

  let calls = 0;
  const fakeFetch = async url => {
    calls++;
    assert.match(url, /gameid=987654321/);
    return { ok: true, headers: { get: () => null }, text: async () => JSON.stringify({ achievementpercentages: { achievements: [{ name: 'ACH_A', percent: 12.5 }] } }) };
  };
  const first = await getRarity('987654321', fakeFetch);
  const second = await getRarity('987654321', fakeFetch);
  assert.deepEqual(first, { ACH_A: 12.5 });
  assert.deepEqual(first, second);
  assert.equal(calls, 1);
  console.log('Consulta pública com cache: OK');
})().catch(error => { console.error(error); process.exitCode = 1; });
