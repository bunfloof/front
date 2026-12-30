// One location's ping measurement over a WebSocket: send "PING 0" every two
// seconds, time the answer, and keep the connection alive by itself.
//
// Any answer counts, whatever it says: most servers reply "PONG" and the time,
// Helsinki's sends "PING 0" back, and an error message has made the same round
// trip. None of them says anything before it is asked, so the first message
// after a ping is its answer. Try that out before adding another server.
//
// A dropped connection is reopened the way the Minecraft server status and IP
// lookup pages do it: retry after 1s, 2s, 4s and so on up to 30s, and start
// again from 1s once a connection opens. Helsinki's server needs it all the
// time, as it hangs up after ten seconds. Phones are the other reason:
// when the browser has been in the background for a while the system kills the
// page's sockets, and without this every location read "ERR" until the visitor
// pressed "Refresh ping times".

/** A round trip in milliseconds, null while measuring, -1 when unreachable. */
export type PingReading = number | null;

export interface PingSocket {
  /** Reconnect now if it is waiting to retry (the page or network is back). */
  wake(): void;
  /** Start over as on first load: forget the reading and reconnect. */
  restart(): void;
  /** Stop for good. */
  close(): void;
}

const PING_EVERY = 2000;
// A ping unanswered for this long means the connection is dead even if it
// still claims to be open, which is how a socket often looks after the page
// was suspended. An answer older than this is not a measurement either.
const PONG_TIMEOUT = 6000;
const CONNECT_TIMEOUT = 8000;
const MAX_RETRY_DELAY = 30000;
// A location that was working keeps showing its last reading for this long
// while it reconnects, so coming back to the page does not flash "ERR".
const GRACE = 6000;

export function createPingSocket(
  url: string,
  report: (reading: PingReading) => void
): PingSocket {
  let ws: WebSocket | null = null;
  let pingTimer: number | undefined;
  let connectTimer: number | undefined;
  let retryTimer: number | undefined;
  let graceTimer: number | undefined;
  let attempts = 0; // failed attempts since a connection last opened
  let measured = false; // has given a reading since the last (re)start
  let sentAt: number | null = null; // the ping still waiting for its answer
  let shown: PingReading = null;
  let closed = false;

  const show = (reading: PingReading) => {
    if (reading === shown) return;
    shown = reading;
    report(reading);
  };

  // Let go of the current connection without hearing from it again.
  const release = () => {
    window.clearInterval(pingTimer);
    window.clearTimeout(connectTimer);
    window.clearTimeout(retryTimer);
    retryTimer = undefined;
    sentAt = null;
    if (ws) {
      ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null;
      ws.close();
      ws = null;
    }
  };

  const lost = () => {
    release();
    if (!measured) {
      show(-1);
    } else if (graceTimer === undefined) {
      graceTimer = window.setTimeout(() => show(-1), GRACE);
    }
    const delay = Math.min(1000 * 2 ** attempts, MAX_RETRY_DELAY);
    attempts++;
    retryTimer = window.setTimeout(connect, delay);
  };

  const ping = () => {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    if (sentAt !== null) {
      // Still waiting: do not send another, or a late answer would be timed
      // against the wrong ping.
      if (Date.now() - sentAt >= PONG_TIMEOUT) lost();
      return;
    }
    sentAt = Date.now();
    ws.send("PING 0");
  };

  function connect() {
    release();
    let socket: WebSocket;
    try {
      socket = new WebSocket(url);
    } catch {
      lost();
      return;
    }
    ws = socket;
    connectTimer = window.setTimeout(lost, CONNECT_TIMEOUT);

    socket.onopen = () => {
      window.clearTimeout(connectTimer);
      attempts = 0;
      pingTimer = window.setInterval(ping, PING_EVERY);
      // Back after a drop: measure at once instead of in two seconds.
      if (measured) ping();
    };
    socket.onmessage = () => {
      if (sentAt === null) return;
      const trip = Date.now() - sentAt;
      sentAt = null;
      // Sent before the page was suspended, answered after: not a real time.
      if (trip > PONG_TIMEOUT) return;
      window.clearTimeout(graceTimer);
      graceTimer = undefined;
      measured = true;
      show(trip);
    };
    // A failed connection reports an error and then a close. Whichever comes
    // first is enough: losing it lets go of the socket, so the other is not
    // heard.
    socket.onerror = socket.onclose = lost;
  }

  connect();

  return {
    wake() {
      if (closed || retryTimer === undefined) return;
      attempts = 0;
      connect();
    },
    restart() {
      if (closed) return;
      window.clearTimeout(graceTimer);
      graceTimer = undefined;
      attempts = 0;
      measured = false;
      show(null);
      connect();
    },
    close() {
      closed = true;
      window.clearTimeout(graceTimer);
      release();
    },
  };
}

/**
 * Runs `wake` when the visitor comes back to the page (tab shown again, page
 * restored from the back/forward cache) or the network returns. Returns the
 * function that stops listening.
 */
export function onPageReturn(wake: () => void): () => void {
  const handler = () => {
    if (document.visibilityState === "visible") wake();
  };
  document.addEventListener("visibilitychange", handler);
  window.addEventListener("pageshow", handler);
  window.addEventListener("online", handler);
  return () => {
    document.removeEventListener("visibilitychange", handler);
    window.removeEventListener("pageshow", handler);
    window.removeEventListener("online", handler);
  };
}
