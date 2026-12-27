// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ id, elements }) {
  const matches = elements.filter((x) => x.id === id);
  if (!matches.length) return 'missing';
  if (matches.length !== 1) return 'duplicate';
  return matches[0].visible && matches[0].enabled ? 'ready' : 'not-interactable';
}
