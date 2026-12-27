import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test as base } from '@playwright/test';
export const test = base.extend<{ url: string }>({
  url: async ({}, use) => {
    const s = createServer(async (req, res) => {
      const send = (status: number, data: unknown) => {
        res.writeHead(status, { 'content-type': 'application/json' });
        res.end(JSON.stringify(data));
      };
      if (req.method !== 'POST' || req.url !== '/products') return send(404, {});
      try {
        let raw = '';
        for await (const c of req) raw += c;
        const b = JSON.parse(raw);
        if (
          !b ||
          typeof b !== 'object' ||
          Array.isArray(b) ||
          Object.keys(b).sort().join(',') !== 'id,name,price' ||
          typeof b.id !== 'string' ||
          typeof b.name !== 'string' ||
          !b.name.trim() ||
          typeof b.price !== 'number' ||
          !Number.isFinite(b.price) ||
          b.price < 0 ||
          b.price > 999999
        )
          return send(400, { error: 'invalid' });
        return send(201, b);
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
