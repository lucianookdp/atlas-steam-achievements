const fs = require('node:fs');
const path = require('node:path');

function parseKeyValues(buffer) {
  let offset = 0;
  function bytes(count) { if (offset + count > buffer.length) throw new Error('Schema truncado'); const start = offset; offset += count; return start; }
  function cstring() { const start = offset; const end = buffer.indexOf(0, start); if (end < 0) throw new Error('String inválida'); offset = end + 1; return buffer.toString('utf8', start, end); }
  function entries(depth) {
    if (depth > 30) throw new Error('Schema profundo demais');
    const result = {};
    while (offset < buffer.length) {
      const type = buffer.readUInt8(bytes(1));
      if (type === 8) return result;
      const key = cstring();
      let value;
      if (type === 0) value = entries(depth + 1);
      else if (type === 1) value = cstring();
      else if (type === 2) value = buffer.readInt32LE(bytes(4));
      else if (type === 3) value = buffer.readFloatLE(bytes(4));
      else if (type === 4 || type === 6) value = buffer.readUInt32LE(bytes(4));
      else if (type === 7) value = buffer.readBigUInt64LE(bytes(8)).toString();
      else throw new Error(`Tipo de schema desconhecido: ${type}`);
      result[key] = value;
    }
    throw new Error('Fim do schema ausente');
  }
  return entries(0);
}
const LANGUAGES = { pt: ['brazilian', 'portuguese', 'english'], en: ['english'] };
function localized(value, lang) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  const key = LANGUAGES[lang].find(name => value[name] != null && value[name] !== '');
  const chosen = key ? value[key] : Object.values(value).find(x => typeof x === 'string' || typeof x === 'number');
  return chosen == null ? '' : String(chosen);
}
// Steam only accepts these from the game's own servers.
function isProtected(item) { return Number(item?.permission || 0) !== 0 || Number(item?.bsetbytrustedgs || 0) !== 0; }
function achievementsFromSchema(root, appid, lang = 'pt', progress = {}) {
  const stats = root[String(appid)]?.stats;
  if (!stats || typeof stats !== 'object') return [];
  const result = [];
  const seen = new Set();
  for (const [statId, stat] of Object.entries(stats)) {
    if (!stat?.bits || typeof stat.bits !== 'object') continue;
    const saved = progress[statId];
    for (const [bitId, bit] of Object.entries(stat.bits)) {
      const id = typeof bit?.name === 'string' ? bit.name : '';
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const unlocked = ((Number(saved?.data || 0) >>> Number(bitId)) & 1) === 1;
      result.push({
        id,
        name: localized(bit.display?.name, lang) || id,
        description: localized(bit.display?.desc, lang),
        hidden: String(bit.display?.hidden || '0') === '1',
        protected: isProtected(stat) || isProtected(bit),
        icon: String(bit.display?.icon || ''),
        unlocked,
        time: unlocked ? saved.AchievementTimes?.[bitId] || null : null
      });
    }
  }
  return result;
}

function readCacheFile(filename) {
  if (fs.statSync(filename).size > 10_000_000) throw new Error('Schema grande demais');
  return parseKeyValues(fs.readFileSync(filename));
}
function latestAccount(folder) {
  let latest = null; let files;
  try { files = fs.readdirSync(folder); } catch { return null; }
  for (const file of files) {
    const account = /^UserGameStats_(\d+)_\d+\.bin$/.exec(file)?.[1];
    if (!account) continue;
    const time = fs.statSync(path.join(folder, file)).mtimeMs;
    if (!latest || time > latest.time) latest = { account, time };
  }
  return latest?.account || null;
}
function readGame(steamPath, account, appid, lang) {
  if (!steamPath || !/^\d{1,12}$/.test(String(appid))) return null;
  const folder = path.join(steamPath, 'appcache', 'stats');
  let root;
  try { root = readCacheFile(path.join(folder, `UserGameStatsSchema_${appid}.bin`)); } catch { return null; }
  let progress = {};
  try { progress = Object.values(readCacheFile(path.join(folder, `UserGameStats_${account || latestAccount(folder)}_${appid}.bin`)))[0]; } catch { /* Never played on this account. */ }
  return { name: String(root[appid]?.gamename || ''), achievements: achievementsFromSchema(root, appid, lang, progress) };
}
// Reads every cached game. Unchanged files are not parsed again, so only the first call is slow.
const parsed = new Map();
function readLibrary(steamPath, account, lang) {
  const folder = path.join(steamPath || '', 'appcache', 'stats');
  const user = account || (steamPath && latestAccount(folder));
  const stamp = file => { try { return fs.statSync(path.join(folder, file)).mtimeMs; } catch { return 0; } };
  const games = new Map();
  for (const appid of cachedAppIds(steamPath)) {
    const version = `${user}-${stamp(`UserGameStatsSchema_${appid}.bin`)}-${stamp(`UserGameStats_${user}_${appid}.bin`)}`;
    const key = `${lang}-${appid}`;
    if (parsed.get(key)?.version !== version) {
      const game = readGame(steamPath, user, appid, lang);
      if (!game) continue;
      const unlocked = game.achievements.filter(item => item.unlocked);
      parsed.set(key, { version, name: game.name, total: game.achievements.length, unlocked: unlocked.length, dated: unlocked.filter(item => item.time).map(({ id, name, icon, time }) => ({ appid, id, name, icon, time })) });
    }
    games.set(appid, parsed.get(key));
  }
  return games;
}
function cachedAppIds(steamPath) {
  try { return fs.readdirSync(path.join(steamPath, 'appcache', 'stats')).map(file => /^UserGameStatsSchema_(\d+)\.bin$/.exec(file)?.[1]).filter(Boolean); }
  catch { return []; }
}
module.exports = { parseKeyValues, achievementsFromSchema, readGame, readLibrary };
