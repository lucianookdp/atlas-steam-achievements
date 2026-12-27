const COPY = {
  pt: {
    pageTitle: 'Atlas · Conquistas Steam', help: 'Ajuda', history: 'Histórico', historyTitle: 'Enviadas pelo Atlas', historyEmpty: 'Você ainda não desbloqueou nada pelo Atlas.', unknownAchievement: 'Conquista não encontrada na lista atual', resConfirmed: 'Confirmada pela Steam', resAlready: 'Você já tinha', resUncertain: 'A Steam não confirmou', resInterrupted: 'Envio interrompido', readyTitle: 'Também prontos para desbloquear', readyNow: 'Pronto para desbloquear', choose: 'Escolher conquistas', view: 'Ver conquistas', banRisk: 'Risco de ban', safetyRisk: 'Dá para desbloquear, mas você pode levar ban', unlockAnyway: 'Desbloquear mesmo assim', banTitle: 'Este jogo pode render ban', banText: 'A Steam ou o desenvolvedor podem tratar conquistas desbloqueadas como trapaça e banir sua conta. O Atlas e seu autor não se responsabilizam por nenhum ban.', banAccept: 'Entendo que minha conta pode ser banida, que o Atlas não desfaz isso e que a responsabilidade é toda minha.', games: 'Jogos', switchLanguage: 'English', homeTitle: '{unlocked} conquistas em {games} jogos', homeText: '{complete} jogos completos. Faltam {missing} conquistas na sua biblioteca.', closestTitle: 'Mais perto do 100%', left: 'Faltam {count}', leftOne: 'Falta 1', recentTitle: 'Últimas conquistas',
    searchGame: 'Buscar jogo', refresh: 'Atualizar biblioteca', sortGames: 'Ordenar jogos', sortClosest: 'Progresso', sortName: 'Nome', sortMissing: 'Faltantes', scopeAll: 'Todos', scopeInstalled: 'Instalados',
    noGames: 'Nenhum jogo com esse filtro.', noLibraryTitle: 'Nenhum jogo encontrado', noLibraryText: 'Abra um jogo pela Steam uma vez para ela guardar a lista de conquistas, depois atualize a biblioteca.', noSteamTitle: 'Steam não encontrada', noSteamText: 'Instale a Steam neste PC e entre na sua conta.', loadFailedTitle: 'O Atlas não respondeu', loadFailedText: 'Confira se a janela do terminal do Atlas continua aberta e atualize a biblioteca.',
    progress: 'Progresso', countOf: '{unlocked} de {total}', noCache: 'Sem lista', neverOpened: 'A Steam ainda não guardou a lista deste jogo. Abra o jogo uma vez pela Steam e atualize a biblioteca.',
    filter: 'Filtrar conquistas', filterAll: 'Todas', filterMissing: 'Faltando', filterUnlocked: 'Desbloqueadas', searchAchievement: 'Buscar conquista', sortAchievements: 'Ordenar conquistas', sortDefault: 'Ordem do jogo', sortCommon: 'Mais comuns primeiro', sortRare: 'Mais raras primeiro', sortRecent: 'Mais recentes primeiro',
    selectAll: 'Selecionar faltantes', clear: 'Limpar', unlock: 'Desbloquear', selected: '{count} selecionadas', selectedOne: '1 selecionada', showMore: 'Mostrar mais ({count})', noMatch: 'Nenhuma conquista com esse filtro.', allDone: 'Você já tem todas as conquistas deste jogo.',
    unlockedOn: 'Desbloqueada em {date}', unlocked: 'Desbloqueada', hidden: 'Oculta', protected: 'Protegida: só o servidor do jogo libera', rarity: '{percent} dos jogadores',
    safetyChecking: 'Conferindo a segurança deste jogo', safetyOk: 'Passou nas travas do Atlas', safetyRunning: 'Feche o jogo aberto para desbloquear', safetyBlocked: 'Só consulta: desbloqueio bloqueado', safetyInstall: 'Só consulta: instale o jogo para desbloquear', safetyReadOnly: 'Modo somente leitura', safetyFailed: 'Só consulta: não foi possível conferir a segurança', recheck: 'Conferir de novo',
    'online.ok': 'Sem modo competitivo online', 'online.vac': 'Usa o anti-cheat da Valve (VAC)', 'online.mmo': 'É um MMO', 'online.pvp': 'Tem modo competitivo contra outros jogadores', 'online.multiplayer': 'Tem multijogador', 'online.onlineOnly': 'É feito para jogar online', 'online.unknown': 'A loja da Steam não informou os modos deste jogo',
    'antiCheat.ok': 'Nenhum anti-cheat na pasta do jogo', 'antiCheat.found': 'Anti-cheat na pasta do jogo: {files}', 'antiCheat.unknown': 'Não foi possível examinar a pasta do jogo',
    'running.ok': 'Nenhum jogo aberto', 'running.open': 'Aberto agora: {apps}', 'running.unknown': 'Não foi possível saber se há jogo aberto', 'steamworks.missing': 'Nenhum jogo instalado tem uma biblioteca da Steam compatível', 'installed.missing': 'O jogo não está instalado neste PC',
    unlockTitle: 'Desbloquear {count} em {game}', unlockTitleOne: 'Desbloquear 1 conquista em {game}', unlockText: 'O Atlas envia uma por vez, confere cada uma na Steam e para se algo ficar incerto. Não dá para desfazer pelo Atlas, e a data de hoje aparece no seu perfil.', interval: 'Espera entre uma e outra', interval0: 'Sem espera', intervalSeconds: '{count} segundos', intervalMinute: '1 minuto', intervalMinutes: '{count} minutos', intervalCustom: 'Personalizada', customSeconds: 'Segundos (1 a 3600)', invalidInterval: 'Use um número inteiro de 1 a 3600 segundos.', totalTime: 'Tempo total: {time}', underMinute: 'menos de 1 minuto', aboutMinutes: 'cerca de {minutes} min', aboutHours: 'cerca de {hours} h {minutes} min', keepOpen: 'Você pode fechar esta aba. Só a janela do terminal do Atlas precisa ficar aberta.',
    risk: 'As travas reduzem o risco, mas nada garante que a Steam ou o jogo não punam a conta. Assumo esse risco, e o Atlas e seu autor não respondem por ban.', riskRequired: 'Marque a caixa para continuar.', cancel: 'Cancelar', close: 'Fechar', stop: 'Parar', stopping: 'Parando', connecting: 'Conectando à Steam', sending: 'Enviando {name}', sent: '{name}: confirmada', waiting: 'Próxima em {time}', queueCount: '{confirmed} de {total} confirmadas',
    doneTitle: 'Pronto', doneText: '{confirmed} de {total} conquistas confirmadas pela Steam.', stoppedTitle: 'Fila parada', uncertainTitle: 'Resultado incerto', uncertainText: 'A Steam não confirmou “{name}”. Confira seu perfil antes de tentar de novo. {confirmed} de {total} confirmadas.', failedTitle: 'O envio parou',
    helpTitle: 'Como o Atlas funciona', helpIntro: 'Você escolhe as conquistas e o Atlas envia uma por vez para a Steam.', helpStep1Title: 'Feche os jogos', helpStep1: 'Com um jogo aberto, o envio pode derrubá-lo.', helpStep2Title: 'Escolha as conquistas', helpStep2: 'Abra um jogo instalado e marque as que você quer.', helpStep3Title: 'Desbloqueie', helpStep3: 'Defina a espera entre uma e outra e confirme.', helpBlocksTitle: 'Jogos competitivos', helpBlocks: 'Também dá para desbloquear, mas o Atlas avisa do risco de ban e pede uma confirmação extra.', helpPrivacyTitle: 'Seus dados', helpPrivacy: 'Ficam neste PC. Só o número do jogo vai para as páginas públicas da Steam, para buscar raridade e ícones.', helpProgressTitle: 'Progresso antigo', helpProgress: 'A lista mostra o que a Steam salvou por último. Atualize no botão ao lado do nome Atlas.', helpRiskTitle: 'O risco é seu.', helpRisk: 'Nenhuma ferramenta garante que não haverá punição, e não dá para desfazer um desbloqueio. O Atlas e seu autor não se responsabilizam por nenhum ban.', account: 'Conta Steam', accountNone: 'Steam sem conta conectada', accountUnknown: 'Nome não encontrado', unlockAccount: 'As conquistas vão para a conta',
    errGAME_RUNNING: 'Há um jogo da Steam aberto. Feche e tente de novo.', errSTATE_UNKNOWN: 'Não foi possível saber se há jogo aberto, então nada foi enviado.', errUNSAFE_GAME: 'Este jogo não passou nas travas. Nada foi enviado.', errPROTECTED: 'O jogo não permite desbloquear esta conquista por fora.', errDLL_UNAVAILABLE: 'O jogo precisa estar instalado, e o Atlas precisa de uma biblioteca da Steam compatível em algum jogo.', errDLL_UNTRUSTED: 'A biblioteca da Steam deste jogo não tem assinatura válida da Valve. Nada foi enviado. Verifique os arquivos do jogo pela Steam.', errSTEAM_INIT_FAILED: 'A Steam recusou a conexão. Abra a Steam, confira se a conta tem o jogo e tente de novo.', errACCOUNT_CHANGED: 'A conta Steam mudou. Atualize a biblioteca e confira o nome da conta antes de tentar de novo.', errTIMEOUT: 'A Steam não respondeu a tempo. Confira seu perfil antes de tentar de novo.', errSTORE_FAILED: 'A Steam não confirmou a gravação. Confira seu perfil antes de tentar de novo.', errBUSY: 'Outra operação está em andamento. Espere terminar.', errREAD_ONLY: 'O Atlas foi aberto em modo somente leitura.', errOFFLINE: 'O Atlas não respondeu. Confira se a janela do terminal continua aberta.', errOther: 'A Steam recusou a operação. Confira seu perfil antes de tentar de novo.'
  },
  en: {
    pageTitle: 'Atlas · Steam Achievements', help: 'Help', history: 'History', historyTitle: 'Sent by Atlas', historyEmpty: 'You have not unlocked anything with Atlas yet.', unknownAchievement: 'Achievement not in the current list', resConfirmed: 'Confirmed by Steam', resAlready: 'You already had it', resUncertain: 'Steam did not confirm it', resInterrupted: 'Sending was interrupted', readyTitle: 'Also ready to unlock', readyNow: 'Ready to unlock', choose: 'Choose achievements', view: 'View achievements', banRisk: 'Ban risk', safetyRisk: 'Can be unlocked, but you may be banned', unlockAnyway: 'Unlock anyway', banTitle: 'This game can get you banned', banText: 'Steam or the developer may treat unlocked achievements as cheating and ban your account. Atlas and its author are not responsible for any ban.', banAccept: 'I understand that my account may be banned, that Atlas cannot undo it, and that this is entirely my own responsibility.', games: 'Games', switchLanguage: 'Português', homeTitle: '{unlocked} achievements in {games} games', homeText: '{complete} games complete. {missing} achievements left in your library.', closestTitle: 'Closest to 100%', left: '{count} left', leftOne: '1 left', recentTitle: 'Latest achievements',
    searchGame: 'Search games', refresh: 'Refresh library', sortGames: 'Sort games', sortClosest: 'Progress', sortName: 'Name', sortMissing: 'Missing', scopeAll: 'All', scopeInstalled: 'Installed',
    noGames: 'No games match this filter.', noLibraryTitle: 'No games found', noLibraryText: 'Open a game through Steam once so it saves the achievement list, then refresh the library.', noSteamTitle: 'Steam not found', noSteamText: 'Install Steam on this PC and sign in.', loadFailedTitle: 'Atlas did not respond', loadFailedText: 'Check that the Atlas terminal window is still open, then refresh the library.',
    progress: 'Progress', countOf: '{unlocked} of {total}', noCache: 'No list', neverOpened: 'Steam has not saved the list for this game yet. Open the game once through Steam, then refresh the library.',
    filter: 'Filter achievements', filterAll: 'All', filterMissing: 'Missing', filterUnlocked: 'Unlocked', searchAchievement: 'Search achievements', sortAchievements: 'Sort achievements', sortDefault: 'Game order', sortCommon: 'Most common first', sortRare: 'Rarest first', sortRecent: 'Most recent first',
    selectAll: 'Select missing', clear: 'Clear', unlock: 'Unlock', selected: '{count} selected', selectedOne: '1 selected', showMore: 'Show more ({count})', noMatch: 'No achievements match this filter.', allDone: 'You already have every achievement in this game.',
    unlockedOn: 'Unlocked on {date}', unlocked: 'Unlocked', hidden: 'Hidden', protected: 'Protected: only the game server can grant it', rarity: '{percent} of players',
    safetyChecking: 'Checking how safe this game is', safetyOk: 'Passed the Atlas safety checks', safetyRunning: 'Close the running game to unlock', safetyBlocked: 'View only: unlocking is blocked', safetyInstall: 'View only: install the game to unlock', safetyReadOnly: 'Read-only mode', safetyFailed: 'View only: the safety check failed', recheck: 'Check again',
    'online.ok': 'No competitive online mode', 'online.vac': 'Uses Valve Anti-Cheat (VAC)', 'online.mmo': 'This is an MMO', 'online.pvp': 'Has a competitive mode against other players', 'online.multiplayer': 'Has multiplayer', 'online.onlineOnly': 'Made to be played online', 'online.unknown': 'The Steam store did not list the modes for this game',
    'antiCheat.ok': 'No anti-cheat in the game folder', 'antiCheat.found': 'Anti-cheat in the game folder: {files}', 'antiCheat.unknown': 'Could not inspect the game folder',
    'running.ok': 'No game running', 'running.open': 'Running now: {apps}', 'running.unknown': 'Could not tell whether a game is running', 'steamworks.missing': 'No installed game has a compatible Steam library', 'installed.missing': 'The game is not installed on this PC',
    unlockTitle: 'Unlock {count} in {game}', unlockTitleOne: 'Unlock 1 achievement in {game}', unlockText: 'Atlas sends one at a time, checks each one with Steam and stops if anything is uncertain. Atlas cannot undo it, and today’s date will show on your profile.', interval: 'Wait between each one', interval0: 'No wait', intervalSeconds: '{count} seconds', intervalMinute: '1 minute', intervalMinutes: '{count} minutes', intervalCustom: 'Custom', customSeconds: 'Seconds (1 to 3600)', invalidInterval: 'Use a whole number from 1 to 3600 seconds.', totalTime: 'Total time: {time}', underMinute: 'under 1 minute', aboutMinutes: 'about {minutes} min', aboutHours: 'about {hours} h {minutes} min', keepOpen: 'You can close this tab. Only the Atlas terminal window has to stay open.',
    risk: 'The checks lower the risk, but nothing guarantees that Steam or the game will not penalize the account. I accept that risk, and Atlas and its author are not responsible for bans.', riskRequired: 'Tick the box to continue.', cancel: 'Cancel', close: 'Close', stop: 'Stop', stopping: 'Stopping', connecting: 'Connecting to Steam', sending: 'Sending {name}', sent: '{name}: confirmed', waiting: 'Next one in {time}', queueCount: '{confirmed} of {total} confirmed',
    doneTitle: 'Done', doneText: '{confirmed} of {total} achievements confirmed by Steam.', stoppedTitle: 'Queue stopped', uncertainTitle: 'Uncertain result', uncertainText: 'Steam did not confirm “{name}”. Check your profile before trying again. {confirmed} of {total} confirmed.', failedTitle: 'Sending stopped',
    helpTitle: 'How Atlas works', helpIntro: 'You choose the achievements and Atlas sends them to Steam, one at a time.', helpStep1Title: 'Close your games', helpStep1: 'Sending with a game open can crash it.', helpStep2Title: 'Choose achievements', helpStep2: 'Open an installed game and select the ones you want.', helpStep3Title: 'Unlock', helpStep3: 'Set the wait between each one and confirm.', helpBlocksTitle: 'Competitive games', helpBlocks: 'You can unlock them too, but Atlas warns you about bans and asks for an extra confirmation.', helpPrivacyTitle: 'Your data', helpPrivacy: 'It stays on this PC. Only the game number goes to public Steam pages, to get rarity and icons.', helpProgressTitle: 'Old progress', helpProgress: 'The list shows what Steam last saved. Refresh it with the button next to the Atlas name.', helpRiskTitle: 'The risk is yours.', helpRisk: 'No tool can guarantee there will be no penalty, and an unlock cannot be undone. Atlas and its author are not responsible for any ban.', account: 'Steam account', accountNone: 'No Steam account signed in', accountUnknown: 'Name not found', unlockAccount: 'The achievements go to the account',
    errGAME_RUNNING: 'A Steam game is running. Close it and try again.', errSTATE_UNKNOWN: 'Could not tell whether a game is running, so nothing was sent.', errUNSAFE_GAME: 'This game did not pass the safety checks. Nothing was sent.', errPROTECTED: 'The game does not allow this achievement to be unlocked externally.', errDLL_UNAVAILABLE: 'The game must be installed, and Atlas needs a compatible Steam library in some installed game.', errDLL_UNTRUSTED: 'The Steam library in this game does not have a valid Valve signature. Nothing was sent. Verify the game files through Steam.', errSTEAM_INIT_FAILED: 'Steam refused the connection. Open Steam, check that the account owns the game and try again.', errACCOUNT_CHANGED: 'The Steam account changed. Refresh the library and check the account name before trying again.', errTIMEOUT: 'Steam did not respond in time. Check your profile before trying again.', errSTORE_FAILED: 'Steam did not confirm the save. Check your profile before trying again.', errBUSY: 'Another operation is in progress. Wait for it to finish.', errREAD_ONLY: 'Atlas was opened in read-only mode.', errOFFLINE: 'Atlas did not respond. Check that the terminal window is still open.', errOther: 'Steam refused the operation. Check your profile before trying again.'
  }
};
const PRESET_INTERVALS = [0, 5, 15, 30, 60, 120, 300];
const POLL_MS = 1000;
const SEND_SECONDS = 5; // Rough time Steam takes per achievement, used only for the estimate.
const PAGE = 200;
const RARE_PERCENT = 10;

function parseIntervalConfig({ mode, customSeconds }) {
  if (PRESET_INTERVALS.some(seconds => String(seconds) === String(mode))) return { mode: String(mode), customSeconds: Number(customSeconds) || 60 };
  const seconds = Number(customSeconds);
  if (mode !== 'custom' || !Number.isInteger(seconds) || seconds < 1 || seconds > 3600) throw new Error('Intervalo inválido: use de 1 a 3600 segundos.');
  return { mode, customSeconds: seconds };
}
function chooseIntervalMs(config) { return (config.mode === 'custom' ? config.customSeconds : Number(config.mode)) * 1000; }
function formatCountdown(ms) {
  const seconds = Math.ceil(Math.max(0, ms) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
// Intervals count from the start of one send to the start of the next.
function queueMinutes(count, seconds) { return ((count - 1) * Math.max(seconds, SEND_SECONDS) + SEND_SECONDS) / 60; }
// 'ready' can be unlocked once every game is closed, 'risky' also needs the ban warning accepted, null cannot be unlocked.
function readiness(checks) {
  const failing = checks.filter(check => !check.ok && check.id !== 'running');
  if (!failing.length && checks.length) return 'ready';
  return failing.length && failing.every(check => check.banRisk) ? 'risky' : null;
}
function sortGames(games, order) {
  const byName = (a, b) => a.name.localeCompare(b.name);
  const ratio = game => game.total && game.unlocked < game.total ? game.unlocked / game.total : -1;
  const orders = { name: byName, missing: (a, b) => (b.total - b.unlocked) - (a.total - a.unlocked) || byName(a, b), closest: (a, b) => ratio(b) - ratio(a) || b.total - a.total || byName(a, b) };
  return [...games].sort(orders[order] || orders.closest);
}
function sortAchievements(list, order, rarity) {
  const percent = (item, missing) => rarity?.[item.id] ?? missing;
  const orders = { common: (a, b) => percent(b, -1) - percent(a, -1), rare: (a, b) => percent(a, 101) - percent(b, 101), recent: (a, b) => (b.time || 0) - (a.time || 0) };
  return orders[order] ? [...list].sort(orders[order]) : list;
}

const $ = id => document.getElementById(id);
const state = { language: 'en', library: null, failed: false, appid: '', achievements: null, rarity: null, safety: null, selected: new Set(), anchor: null, readiness: null, homeScroll: 0, confirmed: {}, names: {}, offline: false, search: '', gameSort: 'closest', installedOnly: false, find: '', filter: 'all', sort: 'default', limit: PAGE, interval: { mode: '60', customSeconds: 60 }, running: false };

function tr(key, values = {}) { return (COPY[state.language][key] ?? key).replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? '')); }
function number(value) { return value.toLocaleString(locale()); }
function locale() { return state.language === 'pt' ? 'pt-BR' : 'en-US'; }
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) key in node ? node[key] = value : node.setAttribute(key, value);
  node.append(...children.filter(child => child != null));
  return node;
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}
function errorText(error) { return COPY[state.language][`err${error.code}`] || tr('errOther'); }
async function api(url, body) {
  let response; let data;
  try {
    response = await fetch(url, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    data = await response.json();
  } catch { throw Object.assign(new Error('offline'), { code: 'OFFLINE' }); }
  if (!response.ok) throw Object.assign(new Error(data.error), { code: data.code });
  return data;
}

function readSaved() {
  localStorage.removeItem('atlas-state'); // Settings from version 0.1.
  try {
    const saved = JSON.parse(localStorage.getItem('atlas-settings') || '{}');
    // "language" from older versions could be the browser's, not a choice, so only "lang" counts.
    if (COPY[saved.lang]) state.language = saved.lang;
    if (typeof saved.gameSort === 'string') state.gameSort = saved.gameSort;
    if (saved.names && typeof saved.names === 'object') state.names = saved.names;
    state.installedOnly = saved.installedOnly === true;
    if (saved.interval) state.interval = parseIntervalConfig(saved.interval);
  } catch { /* Settings are optional. */ }
}
function save() {
  const { language, gameSort, installedOnly, interval, names } = state;
  try { localStorage.setItem('atlas-settings', JSON.stringify({ lang: language, gameSort, installedOnly, interval, names })); } catch { /* Private browsing. */ }
}

function currentGame() { return state.library?.games.find(game => game.appid === state.appid); }
function options(select, entries, value) { select.replaceChildren(...entries.map(([key, label]) => el('option', { value: key, textContent: label, selected: key === value }))); }
function canUnlock() { return !state.library?.readOnly && Boolean(state.safety?.checks?.every(check => check.ok || check.id === 'running' || check.banRisk)); }
function banRisks() { return (state.safety?.checks || []).filter(check => check.banRisk); }
function checkText(check) {
  const apps = (check.apps || []).map(id => state.library.games.find(game => game.appid === id)?.name || `App ${id}`).join(', ');
  return tr(`${check.id}.${check.ok ? 'ok' : check.reason}`, { files: (check.files || []).join(', '), apps });
}
function selectable(item) { return canUnlock() && !item.unlocked && !item.protected; }

// Rebuilds the group and keeps keyboard focus on the option that was just chosen.
function segments(group, entries, value, choose) {
  const focused = group.contains(document.activeElement);
  group.replaceChildren(...entries.map(([key, label, count]) => {
    const button = el('button', { type: 'button', 'aria-pressed': String(key === value) }, label, count == null ? null : el('span', { className: 'muted', textContent: count }));
    button.addEventListener('click', () => { choose(key); segments(group, entries, key, choose); });
    return button;
  }));
  if (focused) group.querySelector('[aria-pressed=true]').focus();
}
// An image that removes itself when Steam has no art for it.
function art(src, props = {}) {
  const image = el('img', { src, alt: '', loading: 'lazy', ...props });
  image.addEventListener('error', () => image.remove());
  return image;
}
function achievementIcon(appid, item) { return el('span', { className: 'achievement-icon' }, item.icon ? art(`/api/icon?appid=${appid}&file=${encodeURIComponent(item.icon)}`) : icon('trophy')); }
function shortDate(time) { return new Date(time * 1000).toLocaleDateString(locale(), { day: 'numeric', month: 'short', year: 'numeric' }); }

function dateTime(time) { return new Date(time).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' }); }
function lockMark(appid) {
  if (state.readiness?.get(appid) !== 'risky') return null;
  return el('span', { className: 'lock-mark', role: 'img', 'aria-label': tr('banRisk'), title: tr('banRisk') }, icon('alert'));
}

function renderChrome() {
  document.documentElement.lang = locale();
  document.title = tr('pageTitle');
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = tr(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => { node.placeholder = tr(node.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => { node.setAttribute('aria-label', tr(node.dataset.i18nAria)); });
  $('refreshButton').title = tr('refresh');
  $('languageButton').textContent = tr('switchLanguage');
  options($('gameSort'), [['closest', tr('sortClosest')], ['missing', tr('sortMissing')], ['name', tr('sortName')]], state.gameSort);
  options($('achievementSort'), [['default', tr('sortDefault')], ['common', tr('sortCommon')], ['rare', tr('sortRare')], ['recent', tr('sortRecent')]], state.sort);
  segments($('scope'), [[false, tr('scopeAll')], [true, tr('scopeInstalled')]], state.installedOnly, value => { state.installedOnly = value; save(); renderLibrary(); });
}
function percentDone(game) { return `${Math.floor(game.unlocked / game.total * 100)}%`; }
// Shown only once loaded, so a game without this art keeps its written name.
function setArt(prefix, appid) {
  if ($(`${prefix}Image`).dataset.appid === appid) return;
  $(`${prefix}Image`).dataset.appid = appid;
  for (const [part, kind] of [['Image', 'hero'], ['Logo', 'logo']]) { $(prefix + part).hidden = true; $(prefix + part).src = `/api/art?appid=${appid}&kind=${kind}`; }
}
function gameRow(game) {
  const row = el('a', { className: 'game-row', href: `#${game.appid}` },
    el('span', { className: 'cover' }, game.name.charAt(0).toUpperCase(), art(`/api/art?appid=${game.appid}&kind=cover`)),
    el('span', { className: 'game-row-text' },
      el('span', { className: 'game-row-name' }, el('span', { textContent: game.name }), lockMark(game.appid)),
      game.total ? el('progress', { max: game.total, value: game.unlocked, 'aria-hidden': 'true' }) : null,
      el('span', { className: game.total && game.unlocked === game.total ? 'game-row-count is-complete' : 'game-row-count' }, el('span', { textContent: game.total ? tr('countOf', { unlocked: game.unlocked, total: game.total }) : tr('noCache') }), game.total ? el('span', { textContent: percentDone(game) }) : null)));
  row.dataset.appid = game.appid;
  if (game.appid === state.appid) row.setAttribute('aria-current', 'page');
  return row;
}
function renderLibrary() {
  const list = $('gameList');
  list.setAttribute('aria-busy', String(!state.library && !state.failed));
  if (!state.library) return list.replaceChildren(...(state.failed ? [] : Array.from({ length: 9 }, () => el('div', { className: 'skeleton' }))));
  const term = state.search.toLocaleLowerCase(locale());
  const games = sortGames(state.library.games.filter(game => (!state.installedOnly || game.installed) && (game.name.toLocaleLowerCase(locale()).includes(term) || game.appid === term)), state.gameSort);
  list.replaceChildren(...(games.length ? games.map(gameRow) : [el('p', { className: 'muted note', textContent: tr('noGames') })]));
}

function shelfItem(game) {
  const left = game.total - game.unlocked;
  return el('a', { className: 'shelf-item', href: `#${game.appid}` },
    el('span', { className: 'shelf-art' }, art(`/api/art?appid=${game.appid}&kind=wide`)),
    el('progress', { max: game.total, value: game.unlocked, 'aria-hidden': 'true' }),
    el('span', { className: 'shelf-text' }, el('strong', { textContent: game.name }), lockMark(game.appid), el('span', { className: 'muted', textContent: left === 1 ? tr('leftOne') : tr('left', { count: left }) })));
}
function renderFeature(game, ready) {
  $('feature').hidden = !game;
  if (!game) return;
  setArt('feature', game.appid);
  $('featureName').textContent = game.name;
  $('featureProgress').max = game.total;
  $('featureProgress').value = game.unlocked;
  $('featureCount').textContent = `${tr('countOf', { unlocked: number(game.unlocked), total: number(game.total) })} · ${percentDone(game)}`;
  $('featureLink').href = `#${game.appid}`;
  $('featureLink').textContent = tr(ready ? 'choose' : 'view');
  $('featureStatus').replaceChildren(...(ready ? [icon('shield'), tr(state.readiness ? 'readyNow' : 'safetyChecking')] : []));
  $('featureStatus').dataset.tone = state.readiness ? 'ok' : 'pending';
}
function renderHome() {
  const games = state.library.games.filter(game => game.total);
  const sum = key => games.reduce((total, game) => total + game[key], 0);
  $('homeTitle').textContent = tr('homeTitle', { unlocked: number(sum('unlocked')), games: number(games.length) });
  $('homeText').textContent = tr('homeText', { complete: number(games.filter(game => game.unlocked === game.total).length), missing: number(sum('total') - sum('unlocked')) });
  const unfinished = sortGames(games, 'closest').filter(game => game.unlocked < game.total);
  const installed = state.library.readOnly ? [] : unfinished.filter(game => game.installed);
  // The games played last come first. Until the checks finish, the likely one is shown as being checked.
  const lastPlayed = game => { const index = state.library.recent.findIndex(item => item.appid === game.appid); return index < 0 ? Infinity : index; };
  const ready = (state.readiness ? installed.filter(game => state.readiness.get(game.appid) === 'ready') : installed.filter(game => lastPlayed(game) < Infinity))
    .sort((a, b) => lastPlayed(a) === lastPlayed(b) ? 0 : lastPlayed(a) - lastPlayed(b)).slice(0, 7);
  const featured = ready[0] || games.find(game => game.appid === state.library.recent[0]?.appid) || unfinished[0];
  renderFeature(featured, Boolean(ready.length));
  const others = state.readiness ? ready.slice(1) : [];
  $('ready').hidden = !others.length;
  $('readyList').replaceChildren(...others.map(shelfItem));
  const closest = unfinished.filter(game => game.unlocked && game !== featured && !others.includes(game)).slice(0, 6);
  $('closest').hidden = !closest.length;
  $('closestList').replaceChildren(...closest.map(shelfItem));
  $('recent').hidden = !state.library.recent.length;
  $('recentList').replaceChildren(...state.library.recent.map(item => el('li', {}, el('a', { href: `#${item.appid}` },
    achievementIcon(item.appid, item),
    el('span', { className: 'achievement-text' }, el('strong', { textContent: item.name }), el('span', { textContent: games.find(game => game.appid === item.appid)?.name })),
    el('span', { className: 'muted', textContent: shortDate(item.time) })))));
}

function renderSafety() {
  const box = $('safety');
  const { safety } = state;
  const checks = safety?.checks || [];
  const failing = checks.filter(check => !check.ok);
  let tone = 'pending'; let title = tr('safetyChecking');
  if (state.library?.readOnly) { tone = 'blocked'; title = tr('safetyReadOnly'); }
  else if (safety?.error) { tone = 'blocked'; title = tr('safetyFailed'); }
  else if (safety?.allowed) { tone = 'ok'; title = tr('safetyOk'); }
  else if (failing.some(check => check.id === 'installed')) { tone = 'blocked'; title = tr('safetyInstall'); }
  else if (failing.some(check => check.id !== 'running' && !check.banRisk)) { tone = 'blocked'; title = tr('safetyBlocked'); }
  else if (failing.some(check => check.id === 'running')) { tone = 'wait'; title = tr('safetyRunning'); }
  else if (failing.length) { tone = 'risk'; title = tr('safetyRisk'); }
  box.dataset.tone = tone;
  const items = state.library?.readOnly ? [] : checks.filter(check => check.id !== 'installed').map(check => el('li', { className: check.ok ? 'pass' : 'stop' }, icon(check.ok ? 'check' : 'x'), checkText(check)));
  const recheck = tone === 'wait' || safety?.error || failing.some(check => check.reason === 'unknown') ? el('button', { type: 'button', className: 'button', textContent: tr('recheck') }) : null;
  recheck?.addEventListener('click', loadSafety);
  box.replaceChildren(el('div', { className: 'safety-title' }, icon({ risk: 'alert', blocked: 'lock' }[tone] || 'shield'), el('h2', { textContent: title }), recheck), ...(items.length ? [el('ul', {}, ...items)] : []));
}
// With Shift, everything between the last box clicked and this one gets the same state.
function toggle(box, extend) {
  const boxes = [...$('achievements').querySelectorAll('input')];
  const to = boxes.indexOf(box);
  const anchor = extend ? boxes.findIndex(other => other.value === state.anchor) : -1;
  const from = anchor < 0 ? to : anchor;
  for (const other of boxes.slice(Math.min(from, to), Math.max(from, to) + 1)) {
    other.checked = box.checked;
    box.checked ? state.selected.add(other.value) : state.selected.delete(other.value);
  }
  state.anchor = box.value;
  renderSelection();
}
function achievementRow(item) {
  const percent = state.rarity?.[item.id];
  const status = item.unlocked ? (item.time ? tr('unlockedOn', { date: shortDate(item.time) }) : tr('unlocked')) : item.protected ? tr('protected') : item.hidden ? tr('hidden') : '';
  const box = selectable(item) ? el('input', { type: 'checkbox', value: item.id, checked: state.selected.has(item.id) }) : null;
  box?.addEventListener('click', event => toggle(box, event.shiftKey));
  return el('li', { className: item.unlocked ? 'is-unlocked' : '' }, el(box ? 'label' : 'div', { className: 'achievement' },
    achievementIcon(state.appid, item),
    el('span', { className: 'achievement-text' }, el('strong', { textContent: item.name }), item.description ? el('span', { textContent: item.description }) : null,
      el('span', { className: 'achievement-meta' },
        percent == null ? null : el('span', { className: percent < RARE_PERCENT ? 'is-rare' : '', textContent: tr('rarity', { percent: `${percent.toLocaleString(locale(), { maximumFractionDigits: 1 })}%` }) }),
        status ? el('span', { textContent: status }) : null)),
    box || el('span', { className: 'mark' }, item.unlocked ? icon('check') : item.protected ? icon('lock') : null)));
}
function renderAchievements() {
  const list = state.achievements;
  const missing = list?.filter(item => !item.unlocked).length || 0;
  const counts = { all: list?.length || 0, missing, unlocked: (list?.length || 0) - missing };
  segments($('filters'), [['all', tr('filterAll'), number(counts.all)], ['missing', tr('filterMissing'), number(counts.missing)], ['unlocked', tr('filterUnlocked'), number(counts.unlocked)]], state.filter, key => { state.filter = key; state.limit = PAGE; renderAchievements(); });
  $('selectAll').hidden = !list?.some(selectable);
  const holder = $('achievements');
  $('showMore').hidden = true;
  if (!list) return holder.replaceChildren(...Array.from({ length: 6 }, () => el('li', { className: 'skeleton' })));
  const term = state.find.toLocaleLowerCase(locale());
  const matches = sortAchievements(list.filter(item => (state.filter === 'all' || item.unlocked === (state.filter === 'unlocked')) && [item.name, item.description, item.id].some(text => text.toLocaleLowerCase(locale()).includes(term))), state.sort, state.rarity);
  const empty = state.offline ? 'errOFFLINE' : !list.length ? 'neverOpened' : state.filter === 'missing' && !missing ? 'allDone' : 'noMatch';
  holder.replaceChildren(...(matches.length ? matches.slice(0, state.limit).map(achievementRow) : [el('li', { className: 'muted note', textContent: tr(empty) })]));
  $('showMore').hidden = matches.length <= state.limit;
  $('showMore').textContent = tr('showMore', { count: number(matches.length - state.limit) });
}
function renderSelection() {
  const count = state.selected.size;
  $('selection').hidden = !count;
  $('selectionCount').textContent = count === 1 ? tr('selectedOne') : tr('selected', { count: number(count) });
}
function renderGame() {
  const game = currentGame();
  $('game').hidden = !game;
  const filled = Boolean(state.library?.games.length);
  $('home').hidden = Boolean(game) || !filled;
  $('blank').hidden = filled || (!state.library && !state.failed);
  if (!game && filled) { renderHome(); return renderSelection(); }
  if (!game) {
    const kind = state.failed ? 'loadFailed' : state.library?.steamFound ? 'noLibrary' : 'noSteam';
    $('blank').replaceChildren(el('h1', { textContent: tr(`${kind}Title`) }), el('p', { textContent: tr(`${kind}Text`) }));
    return renderSelection();
  }
  $('gameName').textContent = game.name;
  $('gameProgress').max = game.total || 1;
  $('gameProgress').value = game.unlocked;
  $('gameCount').textContent = game.total ? `${tr('countOf', { unlocked: game.unlocked, total: game.total })} · ${percentDone(game)}` : tr('noCache');
  renderSafety(); renderAchievements(); renderSelection();
}
function render() { renderChrome(); renderAccount(); renderLibrary(); renderGame(); }

// Steam's cache can lag behind an unlock that was already confirmed in this session.
function applyConfirmed() {
  if (state.offline) return;
  const done = state.confirmed[state.appid];
  if (done && state.achievements) for (const item of state.achievements) if (done[item.id] && !item.unlocked) Object.assign(item, { unlocked: true, time: done[item.id] });
  const game = currentGame();
  if (game && state.achievements) game.unlocked = state.achievements.filter(item => item.unlocked).length;
}
async function loadAchievements() {
  const { appid, language } = state;
  let achievements = []; let offline = false;
  try { ({ achievements } = await api(`/api/achievements?appid=${appid}&lang=${language}`)); } catch { offline = true; }
  if (appid !== state.appid || language !== state.language) return;
  state.offline = offline;
  state.achievements = achievements;
  for (const item of achievements) if (item.unlocked) state.selected.delete(item.id);
  applyConfirmed(); renderGame();
}
async function loadRarity() {
  const { appid } = state;
  const rarity = await api(`/api/rarity?appid=${appid}`).catch(() => null);
  if (appid === state.appid && rarity) { state.rarity = rarity; renderAchievements(); }
}
async function loadSafety() {
  const { appid } = state;
  const safety = await api(`/api/safety?appid=${appid}`).catch(() => ({ allowed: false, error: true, checks: [] }));
  if (appid !== state.appid || JSON.stringify(safety) === JSON.stringify(state.safety)) return;
  state.safety = safety;
  if (!canUnlock() || safety.error) state.selected.clear();
  renderSafety(); renderAchievements(); renderSelection();
}
// Steam's cache has no official name for a few games, so those come from the store once and are kept.
async function loadNames(missing) {
  await Promise.all(missing.map(async game => {
    const found = await api(`/api/name?appid=${game.appid}`).catch(() => null);
    if (found) state.names[game.appid] = game.name = found.name;
  }));
  save(); renderLibrary();
  if (!state.appid || missing.includes(currentGame())) renderGame();
}
function openGame(appid) {
  Object.assign(state, { appid, anchor: null, achievements: null, rarity: null, safety: null, limit: PAGE, find: '', filter: 'all' });
  state.selected.clear();
  $('achievementSearch').value = '';
  setArt('game', appid);
  renderGame(); loadAchievements(); loadRarity(); loadSafety();
}
// The address holds the open game, so the browser's back button works.
function route() {
  if (state.running) return;
  const hash = location.hash.slice(1);
  const appid = state.library?.games.some(game => game.appid === hash) ? hash : '';
  // Refreshing the library or changing language keeps the search, the filter and the selection.
  if (appid === state.appid) { if (appid) { loadAchievements(); loadSafety(); } return; }
  if (!state.appid) state.homeScroll = $('main').scrollTop;
  if (appid) openGame(appid);
  else { state.appid = ''; state.selected.clear(); renderGame(); }
  document.querySelectorAll('.game-row').forEach(row => row.dataset.appid === state.appid ? row.setAttribute('aria-current', 'page') : row.removeAttribute('aria-current'));
  document.querySelector('.game-row[aria-current]')?.scrollIntoView({ block: 'nearest' });
  $('main').scrollTop = appid ? 0 : state.homeScroll;
}
// Opening a game grows its card into the page header, and going back returns it to the card.
async function navigate() {
  if (state.running) return;
  if (!document.startViewTransition || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return route();
  const from = state.appid;
  const cardArt = appid => $('featureImage').dataset.appid === appid ? $('featureImage') : [...document.querySelectorAll('.shelf-item')].find(card => card.hash === `#${appid}`)?.querySelector('.shelf-art');
  const name = (node, value) => { if (node) node.style.viewTransitionName = value; };
  const source = from ? $('gameImage') : cardArt(location.hash.slice(1));
  let target;
  name(source, 'game-art');
  const transition = document.startViewTransition(async () => {
    route();
    name(source, '');
    target = state.appid ? (from ? null : $('gameImage')) : cardArt(from);
    name(target, 'game-art');
    if (state.appid) await Promise.race([$('gameImage').decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 250))]);
  });
  // Opening another game before it ends skips the animation, which is fine.
  transition.ready.catch(() => {});
  await transition.finished.catch(() => {});
  name(target, '');
}
async function loadLibrary() {
  $('refreshButton').disabled = true;
  try { state.library = await api(`/api/library?lang=${state.language}`); state.failed = false; }
  catch { state.library = null; state.failed = true; }
  $('refreshButton').disabled = false;
  const unnamed = (state.library?.games || []).filter(game => !game.official);
  for (const game of unnamed) game.name = state.names[game.appid] || game.name;
  const missing = unnamed.filter(game => !state.names[game.appid]);
  if (missing.length) loadNames(missing);
  render(); route(); loadReadiness();
}
// shortcut: one game at a time, so the store is not flooded; keep the result on disk if large installed libraries make this slow.
async function loadReadiness() {
  const { library } = state;
  if (!library || library.readOnly) return;
  const found = new Map();
  for (const { appid, installed, total } of library.games) {
    if (!installed || !total) continue;
    const safety = await api(`/api/safety?appid=${appid}`).catch(() => null);
    if (library !== state.library) return;
    found.set(appid, readiness(safety?.checks || []));
  }
  state.readiness = found;
  renderLibrary();
  if (!state.appid) renderHome();
}

function renderAccount() {
  $('account').hidden = !state.library;
  if (!state.library) return;
  const { account } = state.library;
  $('account').title = account?.name || '';
  $('account').replaceChildren(icon('user'), ...(account ? [el('span', { textContent: tr('account') }), accountName()] : [el('span', { textContent: tr('accountNone') })]));
}
function accountName() { return el('strong', { textContent: state.library.account.name || tr('accountUnknown') }); }

function showDialog(title, body, actions, help = false) {
  $('dialog').classList.toggle('is-help', help);
  $('dialogTitle').textContent = title;
  $('dialogBody').replaceChildren(...body);
  $('dialogActions').replaceChildren(...actions);
  if (!$('dialog').open) $('dialog').showModal();
  $('dialog').scrollTop = 0; // Focus goes to the button at the end, which can scroll a long dialog.
}
function closeButton() { return el('button', { className: 'button', value: 'close', textContent: tr('close') }); }
function paragraph(text) { return el('p', { textContent: text }); }
function intervalLabel(seconds) { return seconds === 0 ? tr('interval0') : seconds < 60 ? tr('intervalSeconds', { count: seconds }) : seconds === 60 ? tr('intervalMinute') : tr('intervalMinutes', { count: seconds / 60 }); }

function confirmUnlock() {
  const game = currentGame();
  const items = state.achievements.filter(item => state.selected.has(item.id) && selectable(item));
  if (!items.length || state.running) return;
  const risks = banRisks();
  const select = el('select', { id: 'interval' });
  options(select, [...PRESET_INTERVALS.map(seconds => [String(seconds), intervalLabel(seconds)]), ['custom', tr('intervalCustom')]], state.interval.mode);
  const seconds = el('input', { id: 'customSeconds', type: 'number', min: 1, max: 3600, value: state.interval.customSeconds });
  const custom = el('div', { className: 'dialog-field', hidden: state.interval.mode !== 'custom' }, el('label', { htmlFor: 'customSeconds', textContent: tr('customSeconds') }), seconds);
  select.addEventListener('change', () => { custom.hidden = select.value !== 'custom'; });
  const total = el('p', { 'aria-live': 'polite' });
  const showTotal = () => {
    const minutes = Math.round(queueMinutes(items.length, select.value === 'custom' ? Number(seconds.value) : Number(select.value)));
    const time = minutes < 1 ? tr('underMinute') : minutes < 60 ? tr('aboutMinutes', { minutes }) : tr('aboutHours', { hours: Math.floor(minutes / 60), minutes: minutes % 60 });
    total.textContent = tr('totalTime', { time });
  };
  select.addEventListener('change', showTotal); seconds.addEventListener('input', showTotal); showTotal();
  const risk = el('input', { type: 'checkbox', id: 'risk', 'aria-describedby': 'dialogError' });
  const message = el('p', { className: 'dialog-error', id: 'dialogError', 'aria-live': 'polite' });
  const start = el('button', { type: 'button', className: `button ${risks.length ? 'danger' : 'primary'}`, textContent: tr(risks.length ? 'unlockAnyway' : 'unlock') });
  start.addEventListener('click', () => {
    if (!risk.checked) { message.textContent = tr('riskRequired'); return risk.focus(); }
    try { state.interval = parseIntervalConfig({ mode: select.value, customSeconds: seconds.value }); }
    catch { message.textContent = tr('invalidInterval'); return seconds.focus(); }
    save();
    sendQueue(game.appid, items, risks.length > 0);
  });
  showDialog(items.length === 1 ? tr('unlockTitleOne', { game: game.name }) : tr('unlockTitle', { count: number(items.length), game: game.name }),
    [risks.length ? el('section', { className: 'warning' }, icon('alert'), el('div', {}, el('h3', { textContent: tr('banTitle') }), paragraph(tr('banText')), el('ul', {}, ...risks.map(check => el('li', { textContent: checkText(check) }))))) : null, paragraph(tr('unlockText')), state.library.account && el('p', { className: 'account' }, icon('user'), el('span', { textContent: tr('unlockAccount') }), accountName()), el('div', { className: 'dialog-field' }, el('label', { htmlFor: 'interval', textContent: tr('interval') }), select), custom, total, el('label', { className: 'risk' }, risk, el('span', { textContent: tr(risks.length ? 'banAccept' : 'risk') })), message].filter(Boolean),
    [el('button', { className: 'button', value: 'cancel', textContent: tr('cancel') }), start]);
}

async function sendQueue(appid, items, banRisk) {
  try {
    const { queue } = await api('/api/queue', { appid, ids: items.map(item => item.id), seconds: chooseIntervalMs(state.interval) / 1000, confirmation: 'ASSUMO O RISCO', account: state.library.account?.name ?? null, banRisk });
    followQueue(queue);
  } catch (error) { showDialog(tr('failedTitle'), [paragraph(errorText(error))], [closeButton()]); }
}
// The queue runs in the server; this only shows it, so the tab can be closed and opened again.
async function followQueue(queue) {
  const { id, appid, ids } = queue;
  const total = ids.length;
  const nameOf = item => state.achievements?.find(({ id }) => id === item)?.name || item;
  const status = el('p', { 'aria-live': 'polite', textContent: tr('connecting') });
  const countdown = el('p', { className: 'muted' });
  const bar = el('progress', { max: total, value: 0, 'aria-label': tr('progress') });
  const count = el('p', { className: 'muted' });
  const stop = el('button', { type: 'button', className: 'button', textContent: tr('stop') });
  stop.addEventListener('click', () => { stop.disabled = true; stop.textContent = tr('stopping'); api('/api/queue/stop', {}).catch(() => {}); });
  state.running = true;
  localStorage.setItem('atlas-queue', id);
  const game = currentGame()?.name;
  showDialog(total === 1 ? tr('unlockTitleOne', { game }) : tr('unlockTitle', { count: number(total), game }), [status, bar, count, countdown, el('p', { className: 'muted', textContent: tr('keepOpen') })], [stop]);
  let failure = null;
  while (queue?.id === id && queue.status === 'running') {
    const confirmed = Object.keys(queue.confirmed).length;
    bar.value = confirmed;
    count.textContent = tr('queueCount', { confirmed, total });
    const text = !queue.current ? tr('connecting') : tr(queue.waitMs ? 'sent' : 'sending', { name: nameOf(queue.current) });
    if (status.textContent !== text) status.textContent = text;
    countdown.textContent = queue.waitMs ? tr('waiting', { time: formatCountdown(queue.waitMs) }) : '';
    await new Promise(resolve => setTimeout(resolve, POLL_MS));
    try { ({ queue } = await api('/api/queue')); } catch (error) { failure = error; break; }
  }
  state.running = false;
  if (!failure) localStorage.removeItem('atlas-queue');
  const done = queue?.id === id ? queue.confirmed : {};
  const confirmed = Object.keys(done).length;
  state.confirmed[appid] = { ...state.confirmed[appid], ...done };
  Object.keys(done).forEach(item => state.selected.delete(item));
  const summary = tr('doneText', { confirmed, total });
  const [title, text] = failure || queue?.id !== id ? [tr('failedTitle'), errorText(failure || {})]
    : queue.status === 'uncertain' ? [tr('uncertainTitle'), tr('uncertainText', { name: nameOf(queue.current), confirmed, total })]
    : queue.status === 'failed' ? [tr('failedTitle'), `${errorText({ code: queue.error })} ${summary}`]
    : [tr(queue.status === 'stopped' ? 'stoppedTitle' : 'doneTitle'), summary];
  applyConfirmed(); renderLibrary(); renderGame();
  // The back button may have been used while the queue was running.
  if (location.hash.slice(1) === appid) loadSafety(); else route();
  showDialog(title, [paragraph(text)], [closeButton()]);
}
// Picks up a queue that is still running, or one that ended while no tab was open.
async function resumeQueue() {
  const { queue } = await api('/api/queue').catch(() => ({}));
  if (!queue || (queue.status !== 'running' && queue.id !== localStorage.getItem('atlas-queue'))) return;
  location.hash = queue.appid;
  route();
  await loadAchievements();
  followQueue(queue);
}

async function showHistory() {
  let history;
  try { ({ history } = await api(`/api/history?lang=${state.language}`)); } catch (error) { return showDialog(tr('historyTitle'), [paragraph(errorText(error))], [closeButton()]); }
  const outcome = entry => entry.errorCode ? errorText({ code: entry.errorCode }) : entry.result === 'confirmed' ? tr('resConfirmed') : entry.result === 'already-unlocked' ? tr('resAlready') : entry.result ? tr('resUncertain') : tr('resInterrupted');
  const rows = history.map(entry => el('li', {}, achievementIcon(entry.appid, entry),
    el('span', { className: 'achievement-text' },
      el('strong', { textContent: entry.name || tr('unknownAchievement') }),
      el('span', { textContent: state.library?.games.find(game => game.appid === entry.appid)?.name || `App ${entry.appid}` }),
      el('span', { className: 'muted', textContent: `${dateTime(entry.time)} · ${outcome(entry)}` }))));
  showDialog(tr('historyTitle'), [rows.length ? el('ul', { className: 'history', tabIndex: 0 }, ...rows) : paragraph(tr('historyEmpty'))], [closeButton()]);
}

function showHelp() {
  const { recent = [] } = state.library || {};
  const appid = state.appid || $('featureImage').dataset.appid;
  // Each step shows the piece of Atlas it talks about.
  const pictures = [
    [icon('check'), el('span', { textContent: tr('running.ok') })],
    [0, 1, 2].map(index => achievementIcon(recent[index]?.appid, recent[index] || {})),
    [el('span', { className: 'button primary', textContent: tr('unlock') })]
  ];
  showDialog(tr('helpTitle'), [
    appid ? art(`/api/art?appid=${appid}&kind=hero`, { className: 'help-art', loading: 'eager' }) : null,
    el('p', { className: 'help-intro', textContent: tr('helpIntro') }),
    el('ol', { className: 'help-steps' }, ...pictures.map((picture, index) => el('li', {},
      el('div', { className: 'help-picture', 'aria-hidden': 'true' }, ...picture),
      el('h3', { textContent: `${index + 1}. ${tr(`helpStep${index + 1}Title`)}` }), paragraph(tr(`helpStep${index + 1}`))))),
    el('dl', { className: 'help-notes' }, ...['helpBlocks', 'helpPrivacy', 'helpProgress'].map(key => el('div', {}, el('dt', { textContent: tr(`${key}Title`) }), el('dd', { textContent: tr(key) })))),
    el('p', { className: 'help-risk' }, el('strong', { textContent: tr('helpRiskTitle') }), ` ${tr('helpRisk')}`)
  ].filter(Boolean), [closeButton()], true);
}

function start() {
  readSaved(); render(); loadLibrary().then(resumeQueue);
  $('languageButton').addEventListener('click', () => { state.language = state.language === 'pt' ? 'en' : 'pt'; save(); render(); loadLibrary(); });
  $('helpButton').addEventListener('click', showHelp);
  $('historyButton').addEventListener('click', showHistory);
  $('refreshButton').addEventListener('click', loadLibrary);
  $('gameSearch').addEventListener('input', event => { state.search = event.target.value.trim(); renderLibrary(); });
  $('gameSort').addEventListener('change', event => { state.gameSort = event.target.value; save(); renderLibrary(); });
  $('achievementSearch').addEventListener('input', event => { state.find = event.target.value.trim(); state.limit = PAGE; renderAchievements(); });
  $('achievementSort').addEventListener('change', event => { state.sort = event.target.value; renderAchievements(); });
  $('selectAll').addEventListener('click', () => { state.achievements.filter(selectable).forEach(item => state.selected.add(item.id)); renderAchievements(); renderSelection(); });
  $('clearSelection').addEventListener('click', () => { state.selected.clear(); renderAchievements(); renderSelection(); });
  $('unlockButton').addEventListener('click', confirmUnlock);
  $('achievements').addEventListener('mousedown', event => { if (event.shiftKey) event.preventDefault(); }); // Shift+click would select text.
  $('showMore').addEventListener('click', () => { state.limit += PAGE; renderAchievements(); });
  for (const id of ['gameImage', 'gameLogo', 'featureImage', 'featureLogo']) $(id).addEventListener('load', () => { $(id).hidden = false; });
  window.addEventListener('hashchange', navigate);
  $('gameSearch').addEventListener('keydown', event => { if (event.key === 'Enter') document.querySelector('.game-row')?.click(); });
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.target.matches('input, select') || $('dialog').open) return;
    event.preventDefault();
    $(state.appid ? 'achievementSearch' : 'gameSearch').focus();
  });
  $('dialog').addEventListener('cancel', event => { if (state.running) event.preventDefault(); });
  window.addEventListener('focus', () => { if (state.appid && !state.running) loadSafety(); });
}
if (typeof module !== 'undefined') module.exports = { COPY, parseIntervalConfig, chooseIntervalMs, formatCountdown, queueMinutes, readiness, sortGames, sortAchievements };
if (typeof document !== 'undefined') start();
