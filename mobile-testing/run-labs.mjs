// Run the indexed dependency-free mobile testing labs; never launch a native device or external target.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const index = JSON.parse(readFileSync(new URL('./labs.json', import.meta.url), 'utf8'));
const ids = new Set(),
  paths = new Set();
const testFiles = new Set(['matrix.test.mjs', 'queue.test.mjs', 'model.test.mjs']);
let invalid = false;
for (const lab of index) {
  if (
    !lab.id ||
    ids.has(lab.id) ||
    paths.has(lab.path) ||
    !/^mobile-testing\/[a-z0-9-]+$/.test(lab.path) ||
    !testFiles.has(lab.runCommand?.split(' ').at(-1)) ||
    !Number.isInteger(lab.lessonId)
  ) {
    console.error('Invalid/duplicate mobile lab:', lab.id);
    invalid = true;
  }
  ids.add(lab.id);
  paths.add(lab.path);
}
if (invalid) process.exit(1);
const testPaths = index.map((lab) => resolve(root, lab.path, lab.runCommand.split(' ').at(-1)));
const run = spawnSync(process.execPath, ['--test', ...testPaths], { stdio: 'inherit', cwd: root });
if (run.error) {
  console.error(run.error.message);
  process.exit(1);
}
process.exitCode = run.status ?? 1;
