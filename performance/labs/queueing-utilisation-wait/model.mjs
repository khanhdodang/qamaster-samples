// M/M/1 queue: arrivals at rate lambda, service at rate mu (both per second).
export function mm1({ arrival, service }) {
  if (!(arrival >= 0) || !(service > 0)) throw new Error('arrival must be >= 0 and service > 0');
  const rho = arrival / service;
  if (rho >= 1) throw new Error('unstable: utilisation must be below 1');
  return {
    utilisation: rho,
    timeInSystem: 1 / (service - arrival),
    waitInQueue: rho / (service - arrival),
  };
}
