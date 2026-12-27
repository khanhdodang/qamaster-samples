import { createServer } from 'node:http';
export async function startTarget(mode) {
  if (!['healthy', 'mutant'].includes(mode)) throw Error('unsupported synthetic fixture mode');
  const server = createServer((req, res) => {
    if (req.method !== 'GET' || req.url !== '/cart/fixture-1') {
      res.writeHead(404);
      res.end();
      return;
    }
    const quantity = 2,
      unitPrice = 10,
      total = mode === 'healthy' ? quantity * unitPrice : quantity + unitPrice;
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ id: 'fixture-1', quantity, unitPrice, total }));
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return {
    url: 'http://127.0.0.1:' + server.address().port,
    close: () => new Promise((resolve, reject) => server.close((e) => (e ? reject(e) : resolve()))),
  };
}
