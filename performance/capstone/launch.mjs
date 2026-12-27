import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { validateGenerator } from './model.mjs';
const [tool, mode = 'laptop', evidencePath] = process.argv.slice(2);
if (!['jmeter', 'k6', 'locust'].includes(tool) || !['laptop', 'full'].includes(mode))
  throw Error('Usage: node launch.mjs jmeter|k6|locust laptop|full [generator-evidence.json]');
const full = mode === 'full';
if (
  full &&
  (!evidencePath || !validateGenerator(JSON.parse(readFileSync(evidencePath, 'utf8')), 1000))
)
  throw Error('Missing authorized loopback generator capacity evidence; use laptop or simulation.');
const stamp = Date.now();
const args = {
  jmeter: [
    '-n',
    '-t',
    'capstone.jmx',
    '-l',
    'capstone-' + stamp + '.jtl',
    '-Jusers=' + (full ? 1000 : 5),
    '-Jramp=' + (full ? 300 : 5),
    '-Jduration=' + (full ? 1500 : 20),
  ],
  k6: ['run', 'capstone.k6.js'],
  locust: [
    '-f',
    'locustfile.py',
    '--headless',
    '--csv',
    'capstone-' + stamp,
    '--html',
    'capstone-' + stamp + '.html',
    '--exit-code-on-error',
    '1',
  ],
}[tool];
const result = spawnSync(tool, args, {
  stdio: 'inherit',
  env: { ...process.env, CAPSTONE_FULL: full ? 'AUTHORIZED_LOCAL' : '' },
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
