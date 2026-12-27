import assert from 'node:assert/strict';
import { chromium, request } from 'playwright';
import { createServer } from 'node:http';
const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/seed') {
    res.setHeader('Set-Cookie', 'demo=fixture; Path=/');
    res.end(JSON.stringify({ seeded: true }));
    return;
  }
  res.end(JSON.stringify({ cookieSeen: (req.headers.cookie ?? '').includes('demo=fixture') }));
});
await new Promise((resolve, reject) =>
  server.once('error', reject).listen(0, '127.0.0.1', resolve),
);
const baseURL = 'http://127.0.0.1:' + server.address().port;
let browser, isolated;
try {
  browser = await chromium.launch(
    process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  );
  const ctx = await browser.newContext({ baseURL });
  assert.equal((await ctx.request.get('/seed')).status(), 200);
  assert.equal((await (await ctx.request.get('/inspect')).json()).cookieSeen, true);
  isolated = await request.newContext({ baseURL });
  assert.equal((await (await isolated.get('/inspect')).json()).cookieSeen, false);
  await ctx.close();
  console.log('PASS context cookie isolation');
} finally {
  await isolated?.dispose();
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
