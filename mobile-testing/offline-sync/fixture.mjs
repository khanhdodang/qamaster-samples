import { createServer } from 'node:http';

// Synthetic server: the first request commits, then deliberately drops its response.
export async function startFixture() {
  const committed = new Map();
  let dropNext = true;
  const server = createServer(async (req, res) => {
    if (req.method !== 'POST' || req.url !== '/notes') {
      res.writeHead(404).end();
      return;
    }
    try {
      let raw = '';
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 4096) {
          res.writeHead(413).end();
          return;
        }
      }
      const { id, text } = JSON.parse(raw);
      if (typeof id !== 'string' || !id || typeof text !== 'string' || !text) {
        res.writeHead(400).end();
        return;
      }
      if (committed.has(id) && committed.get(id) !== text) {
        res.writeHead(409).end();
        return;
      }
      committed.set(id, text);
      if (dropNext) {
        dropNext = false;
        res.destroy();
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ id }));
    } catch {
      if (!res.headersSent) res.writeHead(400);
      res.end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return {
    url: 'http://127.0.0.1:' + server.address().port + '/notes',
    committed,
    close: () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  };
}
