// Original synthetic BookCart testing oracle for lesson 685. No native app or external service.
export function startup({ processAlive, screenAlive, startMs, readyMs }) {
  if (
    typeof processAlive !== 'boolean' ||
    typeof screenAlive !== 'boolean' ||
    (!processAlive && screenAlive) ||
    ![startMs, readyMs].every(Number.isFinite) ||
    startMs < 0 ||
    readyMs < startMs
  )
    throw Error('invalid trace');
  return {
    type: !processAlive ? 'cold' : screenAlive ? 'hot' : 'warm',
    elapsedMs: readyMs - startMs,
  };
}
