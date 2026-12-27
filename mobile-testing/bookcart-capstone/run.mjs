import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const mode = process.argv[2] ?? 'check';
if (!['check', 'e2e'].includes(mode)) throw new Error('Usage: node run.mjs [check|e2e]');
const cwd = fileURLToPath(new URL('../appium-framework/', import.meta.url));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const steps = mode === 'check' ? [['ci'], ['run', 'typecheck'], ['test']] : [['run', 'e2e']];
for (const args of steps) {
  const r = spawnSync(npm, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.error) throw r.error;
  if (r.status !== 0) process.exit(r.status ?? 1);
}
