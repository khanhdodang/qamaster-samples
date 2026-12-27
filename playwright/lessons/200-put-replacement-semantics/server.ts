import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test as base } from '@playwright/test';
export const test = base.extend<{ url: string }>({
  url: async ({}, use) => {
    const rows = new Map([
      ['1', { id: '1', name: 'Apple', price: 10 }],
      ['2', { id: '2', name: 'Banana', price: 20 }],
    ]);
    const s = createServer(async (req, res) => {
      const u = new URL(req.url ?? '/', 'http://localhost');
      const send = (status: number, data: unknown) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
      };
      try {
        if (u.pathname === '/products' && req.method === 'GET') {
          let a = [...rows.values()].filter((x) =>
            x.name.toLowerCase().includes((u.searchParams.get('q') ?? '').toLowerCase()),
          );
          if (u.searchParams.get('sort') === 'price-desc') a.sort((a, b) => b.price - a.price);
          const offset = Number(u.searchParams.get('offset') ?? 0),
            limit = Number(u.searchParams.get('limit') ?? 100);
          return send(200, { total: a.length, items: a.slice(offset, offset + limit) });
        }
        let raw = '';
        for await (const chunk of req) raw += chunk;
        const b = JSON.parse(raw || '{}');
        if (typeof b.name !== 'string' || typeof b.price !== 'number' || !Number.isFinite(b.price))
          return send(400, { error: 'invalid' });
        if (req.method === 'POST' && u.pathname === '/products') {
          if (typeof b.id !== 'string') return send(400, { error: 'id required' });
          if (rows.has(b.id)) return send(409, { error: 'duplicate' });
          const row = { id: b.id, name: b.name, price: b.price };
          rows.set(b.id, row);
          return send(201, row);
        }
        if (req.method === 'PUT' && u.pathname.startsWith('/products/')) {
          const id = u.pathname.split('/').pop()!;
          if (!rows.has(id)) return send(404, { error: 'missing' });
          const row = { id, name: b.name, price: b.price };
          rows.set(id, row);
          return send(200, row);
        }
        return send(404, { error: 'missing' });
      } catch {
        return send(400, { error: 'invalid' });
      }
    });
    await new Promise<void>((resolve, reject) => {
      s.once('error', reject);
      s.listen(0, '127.0.0.1', resolve);
    });
    try {
      await use('http://127.0.0.1:' + (s.address() as AddressInfo).port);
    } finally {
      s.closeAllConnections();
      await new Promise<void>((resolve, reject) => s.close((e) => (e ? reject(e) : resolve())));
    }
  },
});
