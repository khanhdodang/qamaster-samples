import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';

const history = [
  { id: '1', data: { available: 3 } },
  { id: '2', data: { available: 2 } },
  { id: '3', data: { available: 1 } },
];
async function fixture(t) {
  const server = createServer((req, res) => {
    const last = req.headers['last-event-id'];
    const index = last === undefined ? -1 : history.findIndex(e => e.id === last);
    if (last !== undefined && index === -1) {
      res.writeHead(409); return res.end('unknown cursor');
    }
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    res.write(': heartbeat\n\n');
    for (const event of history.slice(index + 1)) {
      // Deliberately split the logical frame across writes.
      res.write(`id: ${event.id}\nevent: stock\n`);
      res.write(`data: ${JSON.stringify(event.data)}\n\n`);
    }
    res.end();
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => {
    server.close(resolve);
    server.closeAllConnections();
  }));
  return `http://127.0.0.1:${server.address().port}/events`;
}

// A deliberately scoped LF/CRLF single-field parser for this finite fixture.
// Browser EventSource handles the full SSE protocol, reconnect and multiline data.
function parse(text) {
  return text.split(/\r?\n\r?\n/).flatMap(frame => {
    const lines = frame.split(/\r?\n/);
    const field = key => lines.find(x => x.startsWith(key + ': '))?.slice(key.length + 2);
    const data = field('data');
    return data === undefined ? [] : [{id:field('id'),event:field('event'),data:JSON.parse(data)}];
  });
}
async function read(url, last) {
  const response = await fetch(url, {
    headers: last === undefined ? {} : { 'Last-Event-ID': last },
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) return { status: response.status };
  assert.match(response.headers.get('content-type'), /^text\/event-stream/);
  return { status: response.status, events: parse(await response.text()) };
}
test('initial and resumed streams preserve event IDs', async t => {
  const url = await fixture(t);
  const first = await read(url);
  assert.deepEqual(first.events.map(e => e.id), ['1','2','3']);
  assert.deepEqual(first.events.map(e => e.data.available), [3,2,1]);
  const resumed = await read(url, '2');
  assert.deepEqual(resumed.events, [
    { id: '3', event: 'stock', data: { available: 1 } },
  ]);
});
test('unknown cursor is explicit; final cursor has no events', async t => {
  const url = await fixture(t);
  assert.deepEqual(await read(url, 'missing'), {status:409});
  assert.deepEqual((await read(url, '3')).events, []);
});
