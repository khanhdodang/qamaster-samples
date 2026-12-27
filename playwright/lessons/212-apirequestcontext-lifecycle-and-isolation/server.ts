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
      // Synthetic cookie-only client state for this fixture. It is not authentication.
      if (req.url === '/context-session' && req.method === 'POST') {
        let body = '';
        for await (const c of req) body += c;
        try {
          const input = JSON.parse(body);
          if (!input || !['alpha', 'beta'].includes(input.session))
            return send(400, { error: 'invalid session' });
          res.setHeader(
            'set-cookie',
            'demo_context=' + input.session + '; Path=/; HttpOnly; SameSite=Strict',
          );
          return send(200, { session: input.session });
        } catch {
          return send(400, { error: 'invalid session' });
        }
      }
      if (req.url === '/context-session' && req.method === 'GET') {
        const value = (req.headers.cookie ?? '')
          .split(/;\s*/)
          .find((c) => c.startsWith('demo_context='))
          ?.slice('demo_context='.length);
        return send(200, { session: value === 'alpha' || value === 'beta' ? value : null });
      }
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
          if (typeof b.id !== 'string' || typeof b.name !== 'string')
            return send(400, { error: 'invalid' });
          rows.set(b.id, b);
          return send(201, b);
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
