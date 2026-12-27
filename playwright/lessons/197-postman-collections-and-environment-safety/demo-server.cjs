const http = require('node:http');
http
  .createServer((req, res) => {
    res.writeHead(req.url === '/products' ? 200 : 404, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        total: 2,
        items: [
          { id: '1', name: 'Apple', price: 10 },
          { id: '2', name: 'Banana', price: 20 },
        ],
      }),
    );
  })
  .listen(8765, '127.0.0.1', () => console.log('Local demo ready'));
