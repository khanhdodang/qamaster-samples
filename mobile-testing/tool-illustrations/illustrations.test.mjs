import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const files = readdirSync(new URL('.', import.meta.url)).filter((f) => f.endsWith('.svg'));
test('six local annotated figures', () => assert.equal(files.length, 6));
for (const f of files)
  test(f, () => {
    const s = readFileSync(new URL(f, import.meta.url), 'utf8');
    assert.match(s, /role="img" aria-labelledby="title desc"/);
    assert.match(s, /<title id="title">[^<]+<\/title>/);
    assert.match(s, /<desc id="desc">[^<]+<\/desc>/);
    assert.match(s, /Illustration \/ Minh họa/);
    assert.match(s, /viewBox="0 0 1040 460"/);
    assert.equal((s.match(/<circle /g) || []).length, 4);
    assert.doesNotMatch(s, /<script|foreignObject|<image|href=|url\(/i);
  });
