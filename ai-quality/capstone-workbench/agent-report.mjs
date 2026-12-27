import { cases } from './agent-fixtures.mjs';
import { evaluateDataset } from './agent-evaluation.mjs';
const result = evaluateDataset(cases);
console.log(
  JSON.stringify(
    { scope: 'synthetic recorded traces/state; no live agent or tool', ...result },
    null,
    2,
  ),
);
process.exitCode = result.recommendation === 'HOLD' ? 1 : 0;
