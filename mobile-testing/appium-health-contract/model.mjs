// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ status, body }) {
  if (status !== 200) return 'http-error';
  if (typeof body?.value?.ready !== 'boolean') return 'invalid-status';
  return body.value.ready ? 'ready' : 'not-ready';
}
