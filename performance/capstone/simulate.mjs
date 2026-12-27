import { transaction, gate } from './model.mjs';
// Deterministic simulated fixture, not a tool run. Search latency and errors intentionally exceed its gate.
const rows = Array.from({ length: 1000 }, (_, i) => {
  const row = transaction(i);
  return {
    name: row.name,
    ms: row.name === 'search' ? 1250 : row.p95 * 0.6,
    ok: !(row.name === 'search' && i < 44),
  };
});
console.log(JSON.stringify({ type: 'SIMULATED', ...gate(rows) }, null, 2));
