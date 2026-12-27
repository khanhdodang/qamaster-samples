// Verify SBOM component identity and vulnerability triage evidence
// Pure synthetic defensive model; no real targets, secrets, network or release assurance.
import assert from 'node:assert/strict';
const match = (components) =>
  components.filter((c) => c.name === 'demo-codec' && c.version === '2.0.0');
assert.equal(match([{ name: 'demo-codec', version: '2.0.0' }]).length, 1);
assert.equal(match([{ name: 'demo-codec', version: '2.0.1' }]).length, 0);
console.log('PASS: synthetic model 1013');
