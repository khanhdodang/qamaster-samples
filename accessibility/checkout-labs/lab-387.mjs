import assert from 'node:assert/strict';

const button = '<button type="submit">Place order</button>';
const faux = '<div class="button">Place order</div>';
const native = (html) => /^<button\b/.test(html);
assert(native(button));
assert(!native(faux));
console.log('PASS 387');
