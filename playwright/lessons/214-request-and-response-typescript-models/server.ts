import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test as base } from '@playwright/test';
type Row = { id: string; name: string };
export const test = base.extend<{ apiBase: string }>({
  apiBase: async ({}, use) => {
    let tokenVersion = 1;
    const rows = new Map<string, Row>([['1', { id: '1', name: 'Apple' }]]);
    const server = createServer(async (req, res) => {
      const send = (s: number, d: unknown) => {
        res.writeHead(s, { 'content-type': 'application/json', 'cache-control': 'no-store' });
        res.end(JSON.stringify(d));
      };
      if (req.url === '/token' && req.method === 'POST') {
        tokenVersion++;
        return send(200, { accessToken: 'demo-' + tokenVersion, expiresIn: 60 });
      }
      if (req.url === '/products' && req.method === 'GET') return send(200, [...rows.values()]);
      if (req.url === '/products' && req.method === 'POST') {
        let body = '';
        for await (const c of req) body += c;
        try {
          const b = JSON.parse(body);
          if (
            !b ||
            typeof b.id !== 'string' ||
            !b.id.trim() ||
            typeof b.name !== 'string' ||
            !b.name.trim()
          )
            return send(400, { error: 'invalid' });
          const row = { id: b.id, name: b.name };
          rows.set(row.id, row);
          // Explicit fixture-only response modes simulate provider contract drift.
          // No real service or customer record is involved.
          switch (req.headers['x-demo-response-shape']) {
            case 'described':
              return send(201, {
                ...row,
                description: 'Synthetic product',
                providerRevision: 'demo-r1',
              });
            case 'missing-id':
              return send(201, { name: row.name });
            case 'bad-name':
              return send(201, { ...row, name: 42 });
            case 'bad-description':
              return send(201, { ...row, description: null });
            default:
              return send(201, row);
          }
        } catch {
          return send(400, { error: 'invalid' });
        }
      }
      if (req.url === '/private') {
        if (req.headers.authorization !== 'Bearer demo-' + tokenVersion)
          return send(401, { error: 'unauthorized' });
        return send(200, { authenticated: true });
      }
      return send(404, { error: 'not found' });
    });
    await new Promise<void>((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    try {
      await use('http://127.0.0.1:' + (server.address() as AddressInfo).port);
    } finally {
      server.closeAllConnections();
      await new Promise<void>((resolve, reject) =>
        server.close((e) => (e ? reject(e) : resolve())),
      );
    }
  },
});
