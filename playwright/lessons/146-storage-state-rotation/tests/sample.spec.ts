import { test, expect } from '@playwright/test';
test('replace synthetic state without reusing old contexts', async ({ browser }) => {
  const origin = 'http://demo.test';
  async function state(value: string) {
    const c = await browser.newContext();
    try {
      await c.route(origin + '/**', (r) =>
        r.fulfill({ body: '<h1>Demo</h1>', contentType: 'text/html' }),
      );
      const p = await c.newPage();
      await p.goto(origin);
      await p.evaluate((v) => localStorage.setItem('session', v), value);
      return await c.storageState();
    } finally {
      await c.close();
    }
  }
  const old = await state('synthetic-v1'),
    fresh = await state('synthetic-v2');
  expect(old.origins[0].localStorage).toEqual([{ name: 'session', value: 'synthetic-v1' }]);
  const c = await browser.newContext({ storageState: fresh });
  try {
    await c.route(origin + '/**', (r) =>
      r.fulfill({ body: '<h1>Demo</h1>', contentType: 'text/html' }),
    );
    const p = await c.newPage();
    await p.goto(origin);
    expect(await p.evaluate(() => localStorage.getItem('session'))).toBe('synthetic-v2');
  } finally {
    await c.close();
  }
});
