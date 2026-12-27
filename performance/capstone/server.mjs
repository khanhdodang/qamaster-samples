import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
const mix = JSON.parse(readFileSync(new URL('./workload.json', import.meta.url)));
const names = new Set(mix.map((row) => row.name));
const server = createServer((req, res) => {
  const name = req.url?.slice(1);
  const valid = req.method === 'GET' && (name === 'health' || names.has(name));
  res.writeHead(valid ? 200 : 404, { 'content-type': 'application/json' });
  res.end(JSON.stringify(valid ? { transaction: name, synthetic: true } : { error: 'not found' }));
});
server.listen(3001, '127.0.0.1', () => console.log('Synthetic fixture at http://127.0.0.1:3001'));
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => {
    server.close();
    server.closeAllConnections();
  });
