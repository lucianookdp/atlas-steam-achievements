// Public Steam pages only: no account, no key, just the App ID.
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_RESPONSE_BYTES = 2_000_000;
const MAX_ACHIEVEMENTS = 5000;

function cachedLookup(urlFor, parse) {
  const cache = new Map();
  return function lookup(appid, fetcher = fetch) {
    if (!/^\d{1,12}$/.test(String(appid))) return Promise.reject(new Error('App ID inválido.'));
    const hit = cache.get(appid);
    if (hit && hit.expiresAt > Date.now()) return hit.promise;
    const promise = (async () => {
      const response = await fetcher(urlFor(appid), { signal: AbortSignal.timeout(6000), redirect: 'error', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Consulta à Steam falhou (${response.status}).`);
      const raw = await response.text();
      if (Buffer.byteLength(raw, 'utf8') > MAX_RESPONSE_BYTES) throw new Error('Resposta da Steam grande demais.');
      return parse(JSON.parse(raw), appid);
    })();
    cache.set(appid, { promise, expiresAt: Date.now() + DAY_MS });
    promise.catch(() => cache.delete(appid));
    return promise;
  };
}

function parseRarity(payload) {
  const rows = payload?.achievementpercentages?.achievements;
  if (!Array.isArray(rows) || rows.length > MAX_ACHIEVEMENTS) throw new Error('A Steam não retornou uma lista de conquistas para este jogo.');
  return Object.fromEntries(rows.filter(row => typeof row?.name === 'string' && Number.isFinite(Number(row.percent))).map(row => [row.name, Number(row.percent)]));
}
function parseCategories(payload, appid) {
  const categories = payload?.[appid]?.success === true ? payload[appid].data?.categories : null;
  if (!Array.isArray(categories) || !categories.length) throw new Error('A loja da Steam não informou os modos deste jogo.');
  return categories.map(category => Number(category.id));
}
function parseName(payload, appid) {
  const name = payload?.[appid]?.data?.name;
  if (typeof name !== 'string' || !name) throw new Error('A loja da Steam não informou o nome deste jogo.');
  return { name };
}

async function getIcon(appid, file, fetcher = fetch) {
  if (!/^\d{1,12}$/.test(appid) || !/^[0-9a-f]{40}\.jpg$/.test(file)) throw new Error('Ícone inválido.');
  const response = await fetcher(`https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/${appid}/${file}`, { signal: AbortSignal.timeout(6000), redirect: 'error' });
  if (!response.ok || Number(response.headers.get('content-length')) > MAX_RESPONSE_BYTES) throw new Error('Ícone indisponível.');
  return Buffer.from(await response.arrayBuffer());
}

const getRarity = cachedLookup(appid => `https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=${appid}`, parseRarity);
const getCategories = cachedLookup(appid => `https://store.steampowered.com/api/appdetails?appids=${appid}&filters=categories&l=english`, parseCategories);
const getName = cachedLookup(appid => `https://store.steampowered.com/api/appdetails?appids=${appid}&filters=basic&l=english`, parseName);

module.exports = { getRarity, getCategories, getName, getIcon, parseRarity, parseCategories };
