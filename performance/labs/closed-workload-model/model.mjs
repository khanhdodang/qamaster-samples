export function throughput(users, response, think) {
  if (
    !Number.isSafeInteger(users) ||
    users < 0 ||
    ![response, think].every((v) => Number.isFinite(v) && v >= 0) ||
    response + think <= 0
  )
    throw Error('Invalid workload');
  return users / (response + think);
}
