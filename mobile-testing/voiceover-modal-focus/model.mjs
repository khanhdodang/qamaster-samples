// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ openFocus, sequence, closeFocus }) {
  const allowed = ['Discount code', 'Apply', 'Cancel'];
  return [
    ...(openFocus !== 'Discount code' ? ['entry'] : []),
    ...(sequence.some((x) => !allowed.includes(x)) || allowed.some((x) => !sequence.includes(x))
      ? ['containment']
      : []),
    ...(closeFocus !== 'Apply discount' ? ['restore'] : []),
  ];
}
