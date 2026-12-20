// Burn rate = observed error rate / allowed error rate (1 - SLO target).
export function burnRate({ errorRate, sloTarget }) {
  if (!(errorRate >= 0 && errorRate <= 1)) throw new Error('errorRate must be in [0, 1]');
  if (!(sloTarget > 0 && sloTarget < 1)) throw new Error('sloTarget must be in (0, 1)');
  return errorRate / (1 - sloTarget);
}
export function hoursToExhaust({ burn, windowHours }) {
  if (!(burn > 0)) return Infinity;
  return windowHours / burn;
}
export function shouldAlert(burn, threshold = 2) {
  return burn >= threshold;
}
