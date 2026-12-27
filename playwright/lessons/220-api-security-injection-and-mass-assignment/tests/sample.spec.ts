import { test, expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
test('local API binds input and rejects unexpected fields', async ({ request }) => {
  const db = new DatabaseSync(':memory:');
  db.exec("CREATE TABLE users(name TEXT, role TEXT); INSERT INTO users VALUES ('demo','reader');");
  const s = createServer(async (req, res) => {
    const send = (status: number, data: unknown) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    try {
      const u = new URL(req.url ?? '/', 'http://localhost');
      if (req.method === 'GET' && u.pathname === '/users') {
        return send(
          200,
          db
            .prepare('SELECT name,role FROM users WHERE name=?')
            .all(u.searchParams.get('name') ?? ''),
        );
      }
      if (req.method === 'POST' && u.pathname === '/users') {
        let raw = '';
        for await (const c of req) raw += c;
        const b = JSON.parse(raw);
        if (!b || typeof b.name !== 'string' || Object.keys(b).some((k) => k !== 'name'))
          return send(400, { error: 'invalid fields' });
        db.prepare('INSERT INTO users VALUES (?,?)').run(b.name, 'reader');
        return send(201, { name: b.name, role: 'reader' });
      }
      return send(404, {});
    } catch {
      return send(400, { error: 'invalid' });
    }
  });
  try {
    await new Promise<void>((resolve, reject) => {
      s.once('error', reject);
      s.listen(0, '127.0.0.1', resolve);
    });
    const url = 'http://127.0.0.1:' + (s.address() as AddressInfo).port;
    expect(
      await (await request.get(url + '/users', { params: { name: "O'Reilly" } })).json(),
    ).toEqual([]);
    expect(
      (await request.post(url + '/users', { data: { name: 'new', role: 'admin' } })).status(),
    ).toBe(400);
    expect(
      await (await request.post(url + '/users', { data: { name: "O'Reilly" } })).json(),
    ).toEqual({ name: "O'Reilly", role: 'reader' });
    expect(
      await (await request.get(url + '/users', { params: { name: "O'Reilly" } })).json(),
    ).toEqual([{ name: "O'Reilly", role: 'reader' }]);
  } finally {
    if (s.listening) {
      s.closeAllConnections();
      await new Promise<void>((resolve) => s.close(() => resolve()));
    }
    db.close();
  }
});
