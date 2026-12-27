import test from 'node:test';
import assert from 'node:assert/strict';
import { visible } from './model.mjs';
const vp = { width: 360, height: 640, bottom: 24, keyboard: 220 };
test('inclusive usable edge fits', () =>
  assert.equal(visible({ x: 16, y: 348, w: 328, h: 48 }, vp), true));
test('keyboard clips confirm', () =>
  assert.equal(visible({ x: 16, y: 360, w: 328, h: 48 }, vp), false));
test('new keyboard or rotation needs new measurement', () => {
  const rect = { x: 16, y: 360, w: 328, h: 48 };
  assert.equal(visible(rect, { ...vp, keyboard: 180 }), true);
  assert.equal(visible(rect, { width: 640, height: 360, bottom: 24 }), false);
});
test('horizontal clipping and impossible geometry fail', () => {
  assert.equal(visible({ x: 350, y: 10, w: 48, h: 48 }, vp), false);
  assert.throws(() => visible({ x: 0, y: 0, w: 0, h: 48 }, vp));
  assert.throws(() =>
    visible({ x: 0, y: 0, w: 48, h: 48 }, { width: 360, height: 100, keyboard: 200 }),
  );
});
