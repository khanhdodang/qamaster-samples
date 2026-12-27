// Cost of the test window divided by successful transactions in that window.
export function costPerTransaction({ hourlyCostPerInstance, instances, transactionsPerHour }) {
  if (!(hourlyCostPerInstance >= 0) || !(instances >= 0))
    throw new Error('cost and instances must be non-negative');
  if (!(transactionsPerHour > 0)) throw new Error('transactionsPerHour must be positive');
  return (hourlyCostPerInstance * instances) / transactionsPerHour;
}
