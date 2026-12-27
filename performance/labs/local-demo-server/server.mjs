import { createServer } from 'node:http';
const products = [
  { id: '1', name: 'Apple' },
  { id: '2', name: 'Pear' },
  { id: '3', name: 'Banana' },
];
const server = createServer((req, res) => {
  const path = req.url;
  const product = products.find((p) => path === '/products/' + p.id);
  const data = path === '/health' ? { status: 'ready' } : path === '/products' ? products : product;
  res.writeHead(req.method === 'GET' && data ? 200 : 404, { 'content-type': 'application/json' });
  res.end(JSON.stringify(req.method === 'GET' && data ? data : { error: 'not found' }));
});
server.listen(3000, '127.0.0.1', () => console.log('Demo: http://127.0.0.1:3000'));
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => {
    server.close();
    server.closeAllConnections();
  });
