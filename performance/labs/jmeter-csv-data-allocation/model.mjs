export function allocate(rows, users, mode) {
  if (!Number.isInteger(rows) || rows < 0 || !Number.isInteger(users) || users < 0)
    throw new Error('rows and users must be non-negative integers');
  if (mode !== 'recycle' && mode !== 'stop') throw new Error('mode must be recycle or stop');
  const out = [];
  for (let i = 0; i < users; i++) {
    if (mode === 'recycle') out.push(rows === 0 ? null : i % rows);
    else out.push(i < rows ? i : null);
  }
  return out;
}
export function reuse(rows, users, mode) {
  const a = allocate(rows, users, mode);
  return {
    reused: mode === 'recycle' ? Math.max(0, users - rows) : 0,
    stopped: a.filter((x) => x === null).length,
  };
}
