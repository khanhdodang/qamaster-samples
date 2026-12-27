// Original synthetic BookCart testing oracle for lesson 691. No native app or external service.
export function classify(dx, dy, durationMs) {
  if (![dx, dy, durationMs].every(Number.isFinite) || durationMs < 0)
    throw Error('invalid gesture');
  if (Math.hypot(dx, dy) >= 40) return 'swipe';
  return durationMs >= 500 ? 'long-press' : 'tap';
}
export function hit({ x, y, w, h }, px, py) {
  if (![x, y, w, h, px, py].every(Number.isFinite) || w <= 0 || h <= 0)
    throw Error('invalid bounds');
  return px >= x && px < x + w && py >= y && py < y + h;
}
