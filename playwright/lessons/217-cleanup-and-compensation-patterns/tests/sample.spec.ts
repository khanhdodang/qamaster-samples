import { test, expect } from '@playwright/test';
async function scenario(rows: Map<string, string>, fail: boolean) {
  const owned: string[] = [];
  try {
    for (const id of ['demo-a', 'demo-b']) {
      if (rows.has(id)) throw Error('collision');
      rows.set(id, 'synthetic');
      owned.push(id);
    }
    if (fail) throw Error('simulated failure');
  } finally {
    for (const id of owned.reverse()) rows.delete(id);
  }
}
test('compensate only owned records on failure', async () => {
  const rows = new Map([['unrelated', 'keep']]);
  await expect(scenario(rows, true)).rejects.toThrow('simulated failure');
  expect([...rows]).toEqual([['unrelated', 'keep']]);
  await scenario(rows, false);
  expect(rows.size).toBe(1);
});
