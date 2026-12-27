import { performance } from 'node:perf_hooks';
import { transaction, gate } from './model.mjs';
const rows = [];
const target = 'http://127.0.0.1:3001';
// Five users, twenty iterations each: bounded laptop fixture, not a capacity test.
await Promise.all(
  Array.from({ length: 5 }, (_, user) =>
    (async () => {
      for (let i = 0; i < 20; i++) {
        const { name } = transaction(user * 20 + i);
        const start = performance.now();
        let ok = false;
        try {
          const r = await fetch(target + '/' + name, {
            redirect: 'error',
            signal: AbortSignal.timeout(3000),
          });
          const body = await r.json();
          ok = r.status === 200 && body.transaction === name && body.synthetic === true;
        } catch {}
        rows.push({ name, ms: performance.now() - start, ok });
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    })(),
  ),
);
const result = gate(rows);
console.log(JSON.stringify({ type: 'local-laptop-smoke-not-capacity', ...result }, null, 2));
if (!result.pass) process.exitCode = 1;
