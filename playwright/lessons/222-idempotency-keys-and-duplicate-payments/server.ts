import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test as base } from '@playwright/test';
export const test = base.extend<{ url: string }>({
  url: async ({}, use) => {
    let limited = true;
    const payments = new Map<string, { amount: number; id: string }>();
    const rows = [
      { id: '1', price: 20 },
      { id: '2', price: 10 },
      { id: '3', price: 20 },
    ];
    const s = createServer(async (req, res) => {
      const u = new URL(req.url ?? '/', 'http://localhost');
      const send = (status: number, data: unknown, headers: Record<string, string> = {}) => {
        res.writeHead(status, { 'content-type': 'application/json', ...headers });
        res.end(JSON.stringify(data));
      };
      try {
        if (u.pathname === '/limited') {
          if (limited) {
            limited = false;
            return send(429, { error: 'limited' }, { 'retry-after': '0' });
          }
          return send(200, { ok: true });
        }
        if (u.pathname === '/payments' && req.method === 'POST') {
          let raw = '';
          for await (const c of req) raw += c;
          const b = JSON.parse(raw);
          const key = req.headers['idempotency-key'];
          if (typeof key !== 'string' || !Number.isSafeInteger(b.amount) || b.amount <= 0)
            return send(400, {});
          const prior = payments.get(key);
          if (prior) return prior.amount === b.amount ? send(200, prior) : send(409, {});
          const row = { amount: b.amount, id: 'demo-' + (payments.size + 1) };
          payments.set(key, row);
          return send(201, row);
        }
        if (u.pathname === '/payments' && req.method === 'GET')
          return send(200, [...payments.values()]);
        if (u.pathname === '/products') {
          let a = rows.filter((r) => r.price >= Number(u.searchParams.get('min') ?? 0));
          if (u.searchParams.get('sort') === 'price')
            a.sort((x, y) => x.price - y.price || x.id.localeCompare(y.id));
          const cursor = u.searchParams.get('cursor');
          const start = cursor === null ? 0 : a.findIndex((r) => r.id === cursor) + 1;
          if (cursor !== null && start === 0) return send(400, {});
          const items = a.slice(start, start + 2);
          return send(200, { items, next: start + 2 < a.length ? items.at(-1)?.id : null });
        }
        return send(404, {});
      } catch {
        return send(400, {});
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
