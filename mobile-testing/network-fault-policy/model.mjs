// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(events) {
  const references = [];
  let result = 'exhausted';
  for (const event of events.slice(0, 3)) {
    references.push('demo-order-1');
    if (event === 'success') {
      result = 'success';
      break;
    }
    if (!['offline', 'timeout'].includes(event)) {
      result = 'rejected';
      break;
    }
  }
  return { result, references };
}
