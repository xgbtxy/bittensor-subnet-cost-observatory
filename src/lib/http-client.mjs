import http from 'node:http';
import https from 'node:https';
import tls from 'node:tls';

const DEFAULT_UA = 'bittensor-subnet-cost-observatory/1.0 (+https://github.com/xgbtxy/bittensor-subnet-cost-observatory)';

/**
 * Pure Node 20 HTTPS request via HTTP CONNECT proxy when HTTPS_PROXY / HTTP_PROXY is set
 * and direct fetch cannot reach the host. Zero external dependencies.
 */
function fetchViaEnvProxy(urlStr, opts = {}) {
  const proxyStr = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.https_proxy || process.env.http_proxy;
  if (!proxyStr) {
    return Promise.reject(new Error('No HTTP_PROXY/HTTPS_PROXY configured for fallback'));
  }
  const proxyUrl = new URL(proxyStr);
  const target = new URL(urlStr);
  const timeoutMs = opts.timeoutMs || 15000;

  return new Promise((resolve, reject) => {
    const connectReq = http.request({
      host: proxyUrl.hostname,
      port: Number(proxyUrl.port) || 80,
      method: 'CONNECT',
      path: `${target.hostname}:${target.port || 443}`,
      timeout: timeoutMs
    });

    connectReq.on('error', reject);
    connectReq.on('timeout', () => connectReq.destroy(new Error(`Proxy CONNECT timeout for ${target.hostname}`)));

    connectReq.on('connect', (res, socket) => {
      if (res.statusCode !== 200) {
        socket.destroy();
        reject(new Error(`Proxy CONNECT failed with HTTP ${res.statusCode}`));
        return;
      }
      const tlsSocket = tls.connect({
        socket,
        servername: target.hostname,
        ALPNProtocols: ['http/1.1']
      });
      tlsSocket.on('error', reject);

      const req = https.request({
        hostname: target.hostname,
        port: target.port || 443,
        path: target.pathname + target.search,
        method: opts.method || 'GET',
        headers: {
          'User-Agent': DEFAULT_UA,
          'Accept': 'application/json',
          ...(opts.headers || {})
        },
        createConnection: () => tlsSocket,
        timeout: timeoutMs
      }, (resp) => {
        const chunks = [];
        resp.on('data', (chunk) => chunks.push(chunk));
        resp.on('end', () => {
          const buf = Buffer.concat(chunks);
          const status = resp.statusCode || 0;
          resolve({
            status,
            ok: status >= 200 && status < 300,
            text: async () => buf.toString('utf8'),
            json: async () => JSON.parse(buf.toString('utf8'))
          });
        });
      });

      req.on('error', reject);
      req.on('timeout', () => req.destroy(new Error(`Proxy HTTPS timeout for ${target.hostname}`)));
      if (opts.body) req.write(opts.body);
      req.end();
    });

    connectReq.end();
  });
}

/**
 * Resilient JSON/HTTP fetcher with automatic direct -> proxy fallback and retry jitter.
 */
export async function resilientFetch(url, opts = {}) {
  const retries = opts.retries ?? 2;
  const timeoutMs = opts.timeoutMs ?? 12000;
  const headers = {
    'User-Agent': DEFAULT_UA,
    'Accept': 'application/json',
    ...(opts.headers || {})
  };

  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        method: opts.method || 'GET',
        headers,
        body: opts.body,
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (res.status === 429 && attempt < retries) {
        await new Promise((r) => setTimeout(r, 900 * (attempt + 1)));
        continue;
      }
      return res;
    } catch (directErr) {
      lastErr = directErr;
      try {
        const proxyRes = await fetchViaEnvProxy(url, { ...opts, headers, timeoutMs });
        return proxyRes;
      } catch (proxyErr) {
        lastErr = proxyErr.message.includes('No HTTP_PROXY') ? directErr : proxyErr;
      }
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}

export async function fetchJson(url, opts = {}) {
  const res = await resilientFetch(url, opts);
  if (!res.ok) {
    const snippet = (await res.text().catch(() => '')).slice(0, 180);
    throw new Error(`HTTP ${res.status} from ${url}: ${snippet}`);
  }
  return res.json();
}
