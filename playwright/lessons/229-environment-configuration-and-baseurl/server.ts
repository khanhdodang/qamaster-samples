import { createServer } from 'node:http';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { AddressInfo } from 'node:net';
import { test as base } from '@playwright/test';
export const test = base.extend<{ url: string }>({
  url: async ({}, use) => {
    const rows = new Map<string, string>();
    const seen = new Set<string>();
    const s = createServer(async (req, res) => {
      const send = (status: number, data: unknown) => {
        res.writeHead(status, { 'content-type': 'application/json' });
        res.end(JSON.stringify(data));
      };
      try {
        if (req.url === '/webhook' && req.method === 'POST') {
          let raw = '';
          for await (const c of req) raw += c;
          const sig = req.headers['x-signature'];
          const expected = createHmac('sha256', 'synthetic-secret').update(raw).digest();
          if (
            typeof sig !== 'string' ||
            !/^[a-f0-9]{64}$/.test(sig) ||
            !timingSafeEqual(Buffer.from(sig, 'hex'), expected)
          )
            return send(401, {});
          const b = JSON.parse(raw);
          if (typeof b.id !== 'string') return send(400, {});
          if (seen.has(b.id)) return send(409, {});
          seen.add(b.id);
          return send(202, { accepted: true });
        }
        if (req.url === '/records' && req.method === 'POST') {
          let raw = '';
          for await (const c of req) raw += c;
          const b = JSON.parse(raw);
          if (typeof b.id !== 'string' || typeof b.name !== 'string') return send(400, {});
          if (rows.has(b.id)) return send(409, {});
          rows.set(b.id, b.name);
          return send(201, b);
        }
        if (req.url === '/records')
          return send(
            200,
            [...rows].map(([id, name]) => ({ id, name })),
          );
        if (req.url === '/health') return send(200, { status: 'ready' });
        if (req.url === '/') {
          res.writeHead(200, { 'content-type': 'text/html' });
          return res.end(
            '<ul id="records"></ul><script>fetch("/records").then(r=>r.json()).then(rows=>{for(const row of rows){const li=document.createElement("li");li.textContent=row.name;document.querySelector("#records").append(li)}})</script>',
          );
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
