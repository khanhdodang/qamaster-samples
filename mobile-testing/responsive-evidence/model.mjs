// Original synthetic BookCart testing oracle for lesson 407. No native app or external service.
export function visible(rect, viewport) {
  const { width, height, top = 0, bottom = 0, keyboard = 0 } = viewport;
  const { x, y, w, h } = rect;
  if (
    ![width, height, top, bottom, keyboard, x, y, w, h].every(Number.isFinite) ||
    width <= 0 ||
    height <= 0 ||
    top < 0 ||
    bottom < 0 ||
    keyboard < 0 ||
    w <= 0 ||
    h <= 0 ||
    top + bottom + keyboard > height
  )
    throw Error('invalid dimensions');
  return x >= 0 && y >= top && x + w <= width && y + h <= height - bottom - keyboard;
}
