import { test } from '../server';
import { expect, type APIRequestContext } from '@playwright/test';

async function session(context: APIRequestContext) {
  const response = await context.get('/context-session');
  expect(response.status()).toBe(200);
  return await response.json();
}

test('isolated request contexts keep independent cookies; state is shared only by explicit import', async ({
  playwright,
  apiBase,
}) => {
  const a = await playwright.request.newContext({ baseURL: apiBase });
  try {
    const b = await playwright.request.newContext({ baseURL: apiBase });
    try {
      expect(await session(a)).toEqual({ session: null });
      expect(await session(b)).toEqual({ session: null });

      const started = await a.post('/context-session', { data: { session: 'alpha' } });
      expect(started.status()).toBe(200);
      expect(await started.json()).toEqual({ session: 'alpha' });
      expect(await session(a)).toEqual({ session: 'alpha' });
      expect(await session(b)).toEqual({ session: null });

      const second = await b.post('/context-session', { data: { session: 'beta' } });
      expect(second.status()).toBe(200);
      expect(await session(b)).toEqual({ session: 'beta' });
      expect(await session(a)).toEqual({ session: 'alpha' });

      // Invalid session input must not overwrite the existing client cookie.
      const invalid = await a.post('/context-session', { data: { session: 'not-allowed' } });
      expect(invalid.status()).toBe(400);
      expect(await invalid.json()).toEqual({ error: 'invalid session' });
      expect(await session(a)).toEqual({ session: 'alpha' });

      const captured = await a.storageState();
      const clone = await playwright.request.newContext({
        baseURL: apiBase,
        storageState: captured,
      });
      try {
        expect(await session(clone)).toEqual({ session: 'alpha' });
        expect(await session(b)).toEqual({ session: 'beta' });
      } finally {
        await clone.dispose();
      }
      await expect(clone.get('/context-session')).rejects.toThrow(/disposed|closed/i);

      const empty = await playwright.request.newContext({
        baseURL: apiBase,
        storageState: { cookies: [], origins: [] },
      });
      try {
        expect(await session(empty)).toEqual({ session: null });
      } finally {
        await empty.dispose();
      }
    } finally {
      await b.dispose();
    }
  } finally {
    await a.dispose();
  }
});

test('independent client contexts still see the same server-owned products', async ({
  playwright,
  apiBase,
}) => {
  const a = await playwright.request.newContext({ baseURL: apiBase });
  try {
    const b = await playwright.request.newContext({ baseURL: apiBase });
    try {
      const initial = await b.get('/products');
      expect(initial.status()).toBe(200);
      expect(await initial.json()).toEqual([{ id: '1', name: 'Apple' }]);
      const created = await a.post('/products', { data: { id: '2', name: 'Pear' } });
      expect(created.status()).toBe(201);
      expect(await created.json()).toEqual({ id: '2', name: 'Pear' });
      const expected = [
        { id: '1', name: 'Apple' },
        { id: '2', name: 'Pear' },
      ];
      for (const context of [a, b]) {
        const list = await context.get('/products');
        expect(list.status()).toBe(200);
        expect(await list.json()).toEqual(expected);
      }
      expect(await session(a)).toEqual({ session: null });
      expect(await session(b)).toEqual({ session: null });
    } finally {
      await b.dispose();
    }
  } finally {
    await a.dispose();
  }
});
