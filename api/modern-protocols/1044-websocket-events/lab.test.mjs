import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import WebSocket, { WebSocketServer } from 'ws';

async function fixture(t) {
  const server = new WebSocketServer({ host: '127.0.0.1', port: 0 });
  await once(server, 'listening');
  t.after(() => new Promise(resolve => {
    for (const client of server.clients) client.terminate();
    server.close(resolve);
  }));
  server.on('connection', socket => {
    socket.once('message', bytes => {
      let input;
      try { input = JSON.parse(bytes.toString()); } catch {
        return socket.close(1008, 'invalid command');
      }
      if (input.type !== 'subscribe' || input.topic !== 'inventory') {
        return socket.close(1008, 'invalid command');
      }
      socket.send(JSON.stringify({ type: 'subscribed', topic: 'inventory' }));
      socket.send(JSON.stringify({ type: 'stock', seq: 1, available: 3 }));
      socket.send(JSON.stringify({ type: 'stock', seq: 2, available: 2 }));
      socket.close(1000, 'complete');
    });
  });
  return `ws://127.0.0.1:${server.address().port}`;
}

async function collect(url, command) {
  const ws = new WebSocket(url);
  const frames = [];
  ws.on('message', bytes => frames.push(JSON.parse(bytes.toString())));
  const closed = once(ws, 'close');
  const timer = setTimeout(() => ws.terminate(), 3000);
  try {
    await once(ws, 'open');
    ws.send(JSON.stringify(command));
    const [code, reason] = await closed;
    return { frames, code, reason: reason.toString() };
  } finally {
    clearTimeout(timer);
    ws.terminate();
  }
}

test('ack, ordered updates and normal close', async t => {
  const result = await collect(await fixture(t), {
    type: 'subscribe', topic: 'inventory',
  });
  assert.deepEqual(result.frames, [
    { type: 'subscribed', topic: 'inventory' },
    { type: 'stock', seq: 1, available: 3 },
    { type: 'stock', seq: 2, available: 2 },
  ]);
  assert.equal(result.code, 1000);
});
test('invalid subscription closes without stock events', async t => {
  const result = await collect(await fixture(t), {
    type: 'subscribe', topic: 'unknown',
  });
  assert.equal(result.code, 1008);
  assert.deepEqual(result.frames, []);
});
