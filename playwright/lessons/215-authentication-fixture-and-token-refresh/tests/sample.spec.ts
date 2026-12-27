import { test } from '../server';
import { expect } from '@playwright/test';
import { AuthClient } from '../src/auth';

test('synthetic token rotation accepts current client state and rejects missing or stale credentials', async ({
  request,
  apiBase,
}) => {
  const auth = new AuthClient(apiBase, request);

  const anonymous = await request.get(apiBase + '/private');
  expect(anonymous.status()).toBe(401);
  expect(await anonymous.json()).toEqual({ error: 'unauthorized' });
  expect(await auth.privateStatus()).toBe(401);

  const first = await auth.login();
  expect(first.length > 0).toBe(true);
  expect(await auth.privateStatus()).toBe(200);
  const firstRequest = await request.get(apiBase + '/private', {
    headers: { Authorization: 'Bearer ' + first },
  });
  expect(firstRequest.status()).toBe(200);
  expect(await firstRequest.json()).toEqual({ authenticated: true });

  const second = await auth.refresh();
  // Compare booleans so unexpected assertion output never dumps token values.
  expect(second.length > 0 && second !== first).toBe(true);
  const stale = await request.get(apiBase + '/private', {
    headers: { Authorization: 'Bearer ' + first },
  });
  expect(stale.status()).toBe(401);
  expect(await stale.json()).toEqual({ error: 'unauthorized' });
  const stillAnonymous = await request.get(apiBase + '/private');
  expect(stillAnonymous.status()).toBe(401);

  expect(await auth.privateStatus()).toBe(200);
  const refreshed = await request.get(apiBase + '/private', {
    headers: { Authorization: 'Bearer ' + second },
  });
  expect(refreshed.status()).toBe(200);
  expect(await refreshed.json()).toEqual({ authenticated: true });
});
