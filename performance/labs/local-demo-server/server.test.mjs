import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
test('local demo', { timeout: 10000 }, async () => {
  const child = spawn(process.execPath, ['server.mjs'], { stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    await Promise.race([
      once(child.stdout, 'data'),
      once(child, 'exit').then(() => {
        throw Error('Server exited');
      }),
    ]);
    const r = await fetch('http://127.0.0.1:3000/health');
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { status: 'ready' });
    assert.equal((await fetch('http://127.0.0.1:3000/products/999')).status, 404);
  } finally {
    if (child.exitCode === null) {
      const done = once(child, 'exit');
      child.kill();
      await done;
    }
  }
});
