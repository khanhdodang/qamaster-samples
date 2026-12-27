import { test, expect } from '@playwright/test';
function diagnostic(status: number, method: string) {
  return { status, method };
}
test('allowlisted diagnostics exclude sensitive data', async ({}, info) => {
  const response = {
    status: 503,
    method: 'GET',
    authorization: 'synthetic-secret',
    body: 'private-demo',
  };
  const safe = diagnostic(response.status, response.method);
  expect(safe).toEqual({ status: 503, method: 'GET' });
  await info.attach('diagnostic', { body: JSON.stringify(safe), contentType: 'application/json' });
});
