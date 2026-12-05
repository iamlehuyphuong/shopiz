import zalopersonalChannel from 'dashboard/api/channel/zalopersonalChannel';

const POLL_INTERVAL_MS = 1500;
const MAX_WAIT_MS = 5 * 60 * 1000;

// Polls a QR login started by generateQR until it succeeds or fails, and returns a function that
// stops it. onSuccess gets the Zalo account id; onError gets the gateway's reason, or null when the
// login expired.
export const pollZaloLogin = (sessionId, { onSuccess, onError }) => {
  const startedAt = Date.now();
  let timer = null;
  let stopped = false;

  const stop = () => {
    stopped = true;
    clearTimeout(timer);
  };

  const finish = (callback, value) => {
    stop();
    callback(value);
  };

  const tick = async () => {
    if (Date.now() - startedAt > MAX_WAIT_MS) {
      finish(onError, null);
      return;
    }
    try {
      const { data } = await zalopersonalChannel.loginState(sessionId);
      if (stopped) return;
      const { status, ownId, error } = data.data;
      if (status === 'success') {
        finish(onSuccess, ownId);
        return;
      }
      if (status === 'error') {
        finish(onError, error);
        return;
      }
    } catch (error) {
      if (stopped) return;
      if (error.response?.status === 404) {
        finish(onError, null);
        return;
      }
      // Network or gateway hiccup: ask again on the next tick.
    }
    timer = setTimeout(tick, POLL_INTERVAL_MS);
  };

  timer = setTimeout(tick, POLL_INTERVAL_MS);
  return stop;
};
