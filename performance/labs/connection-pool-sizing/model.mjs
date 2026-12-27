// Little's Law: busy connections = arrival rate x hold time.
export function poolSize({ arrival, holdSeconds, headroom }) {
  if (!(arrival >= 0) || !(holdSeconds >= 0))
    throw new Error('arrival and hold time must be non-negative');
  if (!(headroom >= 0 && headroom < 1)) throw new Error('headroom must be in [0, 1)');
  const busy = arrival * holdSeconds;
  return { busy, size: Math.ceil(busy / (1 - headroom)) };
}
export function utilisation(busy, size) {
  if (!(size > 0)) throw new Error('pool size must be positive');
  return busy / size;
}
