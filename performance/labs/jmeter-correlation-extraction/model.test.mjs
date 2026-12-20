import test from 'node:test';
import assert from 'node:assert/strict';
import { extractValue, authHeader, correlate } from './model.mjs';
test('extracts a string token from a JSON body', () => {
  assert.equal(extractValue('{"token":"abc123","status":"ok"}', 'token'), 'abc123');
});
test('returns null for missing keys, non-JSON bodies and empty strings', () => {
  assert.equal(extractValue('{"status":"ok"}', 'token'), null);
  assert.equal(extractValue('<html>login</html>', 'token'), null);
  assert.equal(extractValue('{"token":""}', 'token'), null);
});
test('reuses the extracted token in the next request header', () => {
  assert.deepEqual(authHeader('abc123'), { Authorization: 'Bearer abc123' });
  assert.throws(() => authHeader(''));
});
test('correlate fails loudly when no response carries the value', () => {
  assert.equal(correlate(['<html>', '{"token":"t1"}'], 'token'), 't1');
  assert.throws(() => correlate(['{}', '{}'], 'token'), /correlation failed/);
});
