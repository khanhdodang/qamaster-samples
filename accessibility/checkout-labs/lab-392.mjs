import assert from 'node:assert/strict';

const lum = (hex) => {
  const c = hex
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
assert.equal(ratio('000000', 'ffffff'), 21);
assert(ratio('595959', 'ffffff') >= 4.5);
assert(ratio('777777', 'ffffff') < 4.5);
console.log('PASS 392');
