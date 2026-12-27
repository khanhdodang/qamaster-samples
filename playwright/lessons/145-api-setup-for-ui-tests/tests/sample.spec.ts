import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
test('seed local data by API then verify in UI', async ({ request, page }) => {
  const items = new Map<string, string>();
  const server = createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (req.method === 'POST' && url.pathname === '/api/items') {
      let body = '';
      for await (const chunk of req) body += chunk;
      try {
        const { id, name } = JSON.parse(body);
        if (typeof id !== 'string' || typeof name !== 'string') throw Error('invalid');
        items.set(id, name);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ id }));
      } catch {
        res.writeHead(400);
        res.end();
      }
      return;
    }
    if (req.method === 'GET' && url.pathname === '/api/items') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify([...items.values()]));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(
      '<ul></ul><script>fetch("/api/items").then(r=>r.json()).then(items=>{for(const name of items){const li=document.createElement("li");li.textContent=name;document.querySelector("ul").append(li)}})</script>',
    );
  });
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
  try {
    const response = await request.post(base + '/api/items', {
      data: { id: 'demo-1', name: 'Synthetic product' },
    });
    expect(response.status()).toBe(201);
    await page.goto(base);
    await expect(page.getByRole('listitem')).toHaveText('Synthetic product');
  } finally {
    items.clear();
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve())));
  }
});
