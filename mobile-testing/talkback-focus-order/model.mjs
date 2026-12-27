// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
const expected = ['Address', 'Delivery', 'Total', 'Place order'];
export function evaluate(items) {
  const missing = expected.filter((x) => !items.includes(x)),
    duplicate = [...new Set(items.filter((x, i) => items.indexOf(x) !== i))];
  return { missing, duplicate, order: JSON.stringify(items) === JSON.stringify(expected) };
}
