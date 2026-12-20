// Instances needed for a peak, keeping headroom for spikes and failures.
export function instancesNeeded({ peakRps, perInstanceRps, headroom }) {
  if (!(peakRps >= 0)) throw new Error('peakRps must be non-negative');
  if (!(perInstanceRps > 0)) throw new Error('perInstanceRps must be positive');
  if (!(headroom >= 0 && headroom < 1)) throw new Error('headroom must be in [0, 1)');
  return Math.ceil(peakRps / (perInstanceRps * (1 - headroom)));
}
