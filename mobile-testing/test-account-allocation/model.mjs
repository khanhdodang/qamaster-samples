// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ environment, workers, accounts }) {
  if (
    environment !== 'sandbox' ||
    new Set(workers).size !== workers.length ||
    new Set(accounts).size !== accounts.length ||
    accounts.length < workers.length ||
    accounts.some((a) => !/^sandbox-\d+$/.test(a))
  )
    return null;
  return Object.fromEntries([...workers].sort().map((w, i) => [w, [...accounts].sort()[i]]));
}
