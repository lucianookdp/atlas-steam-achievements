const { randomUUID } = require('node:crypto');
const { setTimeout: delay } = require('node:timers/promises');
const { validateIds } = require('./steam-native');
const { classifyError } = require('./activity-log');
const { fail } = require('./unlocker');

const MAX_ITEMS = 5000;
const MAX_SECONDS = 3600;

function authorizeQueue(body) {
  if (!body || !/^\d{1,12}$/.test(String(body.appid))) throw new Error('App ID inválido.');
  if (body.confirmation !== 'ASSUMO O RISCO') throw new Error('Confirmação de risco ausente.');
  if (!Array.isArray(body.ids) || !body.ids.length || body.ids.length > MAX_ITEMS || new Set(body.ids).size !== body.ids.length) throw new Error('Seleção de conquistas inválida.');
  body.ids.forEach(id => validateIds([id]));
  if (!Number.isInteger(body.seconds) || body.seconds < 0 || body.seconds > MAX_SECONDS) throw new Error('Intervalo inválido.');
  return { appid: String(body.appid), ids: body.ids, seconds: body.seconds, banRisk: body.banRisk === true };
}

// Sends one achievement at a time. It lives in the server, so closing the browser tab does not interrupt it.
function createQueue({ unlock, account, record, wait = (ms, signal) => delay(ms, null, { signal }), now = Date.now }) {
  let state = null;
  let stopper = null;

  async function send(id, steamId, banRisk) {
    const entry = { operation: randomUUID(), action: 'unlock', appid: state.appid, achievementId: id };
    const started = now();
    // Unlike the later events, a send that cannot be logged does not start.
    record({ ...entry, stage: 'started' });
    const log = event => { try { record({ ...entry, elapsedMs: now() - started, ...event }); } catch (error) { console.error('Could not write the local log:', error.code || 'UNKNOWN'); } };
    try {
      const result = await unlock(state.appid, id, steamId, count => log({ stage: 'submitted', count }), banRisk);
      log({ stage: 'finished', result: result.alreadyUnlocked ? 'already-unlocked' : result.status });
      return result.status;
    } catch (error) {
      log({ stage: 'failed', errorCode: classifyError(error) });
      throw error;
    }
  }
  async function run(steamId, seconds, banRisk) {
    try {
      let next = 0;
      for (const id of state.ids) {
        state.nextAt = next;
        if (next > now()) await wait(next - now(), stopper.signal).catch(() => {});
        if (stopper.signal.aborted) return state.status = 'stopped';
        Object.assign(state, { current: id, nextAt: null });
        next = now() + seconds * 1000;
        if (await send(id, steamId, banRisk) !== 'confirmed') return state.status = 'uncertain';
        state.confirmed[id] = Math.floor(now() / 1000);
      }
      state.status = 'done';
    } catch (error) { Object.assign(state, { status: 'failed', error: classifyError(error) }); }
  }

  return {
    start({ appid, ids, seconds, banRisk }) {
      if (state?.status === 'running') throw fail('BUSY', 'Aguarde a fila atual terminar.');
      const steamId = account();
      if (!steamId) throw fail('STEAM_INIT_FAILED', 'Nenhuma conta conectada na Steam.');
      stopper = new AbortController();
      state = { id: randomUUID(), appid, ids, confirmed: {}, current: null, nextAt: null, status: 'running', error: null };
      return run(steamId, seconds, banRisk);
    },
    stop() { stopper?.abort(); },
    view() { return state && { ...state, nextAt: undefined, waitMs: state.nextAt ? Math.max(0, state.nextAt - now()) : 0 }; }
  };
}

module.exports = { createQueue, authorizeQueue };
