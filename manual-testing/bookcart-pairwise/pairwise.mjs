// BookCart training fixture: independent pairwise oracle, not an actual browser test.
export const factors = {
  browser: ['Chromium', 'Firefox'],
  payment: ['Card', 'Wallet'],
  locale: ['EN', 'VI'],
};
export const worked = [
  { browser: 'Chromium', payment: 'Card', locale: 'EN' },
  { browser: 'Chromium', payment: 'Wallet', locale: 'VI' },
  { browser: 'Firefox', payment: 'Card', locale: 'VI' },
  { browser: 'Firefox', payment: 'Wallet', locale: 'EN' },
];
export function combinations(factors, allowed = () => true) {
  const keys = Object.keys(factors);
  if (
    keys.length < 2 ||
    keys.some((k) => !factors[k].length || new Set(factors[k]).size !== factors[k].length)
  ) {
    throw new Error('Two or more nonempty factors with unique values required');
  }
  return keys
    .reduce(
      (rows, key) => rows.flatMap((row) => factors[key].map((value) => ({ ...row, [key]: value }))),
      [{}],
    )
    .filter(allowed);
}
function pairs(row, keys) {
  return keys.flatMap((a, i) =>
    keys.slice(i + 1).map((b) => JSON.stringify([a, row[a], b, row[b]])),
  );
}
export function audit(factors, selected, allowed = () => true) {
  const keys = Object.keys(factors);
  const valid = combinations(factors, allowed);
  const required = new Set(valid.flatMap((row) => pairs(row, keys)));
  const covered = new Set();
  const invalid = [];
  const duplicates = [];
  const seen = new Set();
  for (const row of selected) {
    if (!valid.some((candidate) => keys.every((k) => candidate[k] === row[k]))) {
      invalid.push(row);
      continue;
    }
    const id = JSON.stringify(keys.map((k) => row[k]));
    if (seen.has(id)) duplicates.push(row);
    seen.add(id);
    for (const pair of pairs(row, keys)) covered.add(pair);
  }
  const missing = [...required]
    .filter((pair) => !covered.has(pair))
    .map((pair) => JSON.parse(pair));
  return {
    complete: required.size > 0 && !missing.length && !invalid.length && !duplicates.length,
    required: required.size,
    covered: covered.size,
    missing,
    invalid,
    duplicates,
  };
}
export function greedy(factors, allowed = () => true) {
  const keys = Object.keys(factors);
  const candidates = combinations(factors, allowed);
  const missing = new Set(candidates.flatMap((row) => pairs(row, keys)));
  const selected = [];
  while (missing.size) {
    const ranked = candidates.map((row) => ({
      row,
      gain: pairs(row, keys).filter((p) => missing.has(p)).length,
    }));
    ranked.sort((a, b) => b.gain - a.gain);
    const best = ranked[0];
    if (!best?.gain) throw new Error('Unable to cover remaining pairs');
    selected.push(best.row);
    for (const pair of pairs(best.row, keys)) missing.delete(pair);
  }
  return selected;
}
