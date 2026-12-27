import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test as base } from '@playwright/test';
export const test = base.extend<{ url: string }>({
  url: async ({}, use) => {
    let row: { id: string; name: string; price: number } | null = {
      id: '1',
      name: 'Apple',
      price: 10,
    };
    const s = createServer(async (req, res) => {
      const send = (status: number, data?: unknown) => {
        if (data === undefined) {
          res.writeHead(status);
          res.end();
          return;
        }
        res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify(data));
      };
      const path = req.url;
      if (path === '/private' || path === '/owned/1') {
        const token = req.headers.authorization;
        if (token !== 'Bearer demo-owner' && token !== 'Bearer demo-other')
          return send(401, { error: 'unauthenticated' });
        if (path === '/owned/1' && token !== 'Bearer demo-owner')
          return send(403, { error: 'forbidden' });
        return send(200, { id: '1' });
      }
      if (path !== '/products/1') return send(404, { error: 'missing' });
      if (req.method === 'DELETE') {
        row = null;
        return send(204);
      }
      if (!row) return send(404, { error: 'missing' });
      if (req.method === 'GET') return send(200, row);
      if (req.method === 'PATCH') {
        try {
          let raw = '';
          for await (const chunk of req) raw += chunk;
          const b = JSON.parse(raw);
          if (
            !b ||
            typeof b !== 'object' ||
            Array.isArray(b) ||
            Object.keys(b).some((k) => !['name', 'price'].includes(k)) ||
            ('name' in b && typeof b.name !== 'string') ||
            ('price' in b && (typeof b.price !== 'number' || !Number.isFinite(b.price)))
          )
            return send(400, { error: 'invalid' });
          row = { ...row, ...b };
          return send(200, row);
        } catch {
          return send(400, { error: 'invalid' });
        }
      }
      return send(405, { error: 'method' });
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
