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
      if (req.method !== 'POST' || req.url !== '/upload') return send(404, {});
      try {
        const chunks: Buffer[] = [];
        let size = 0;
        for await (const c of req) {
          size += c.length;
          if (size > 65536) return send(413, {});
          chunks.push(Buffer.from(c));
        }
        const type = req.headers['content-type'] ?? '';
        if (!type.startsWith('multipart/form-data;')) return send(415, {});
        const form = await new Response(Buffer.concat(chunks), {
          headers: { 'content-type': type },
        }).formData();
        const file = form.get('file');
        if (!file || typeof file === 'string') return send(400, {});
        return send(201, { name: file.name, type: file.type, content: await file.text() });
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
