// Dependency-free teaching harness. Everything is local, synthetic and deterministic.
// No model, network, shell, file writes, credentials, or real third-party actions.
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
export const isMain = (url: string) =>
  !!process.argv[1] && fileURLToPath(url) === resolve(process.argv[1]);
export type Project<I, O> = {
  id: string;
  fixture: I;
  analyze: (input: I) => O;
};
export type Audit = {
  step: 'read' | 'analyze' | 'proposal' | 'approval' | 'mock-write';
  outcome: string;
  attempt?: number;
};
export type Options<I> = {
  input?: I;
  resource?: string;
  transientFailures?: number;
  maxCalls?: number;
  maxCost?: number;
  maxRetries?: number;
  approval?: string;
};
export type Result<O> = {
  status: 'approval-required' | 'mock-recorded' | 'blocked' | 'invalid-input';
  report?: O;
  proposal?: string;
  calls: number;
  cost: number;
  audit: Audit[];
  records: { action: string; report: O }[];
};
export function requireValid(condition: unknown): asserts condition {
  if (!condition) throw new Error('invalid synthetic input');
}
const integer = (v: number, min: number, max: number) =>
  Number.isSafeInteger(v) && v >= min && v <= max;
export function runProject<I, O>(project: Project<I, O>, options: Options<I> = {}): Result<O> {
  const {
    maxCalls = 4,
    maxCost = 8,
    maxRetries = 1,
    transientFailures = 0,
    resource = project.id,
    approval,
  } = options;
  let calls = 0,
    cost = 0;
  const audit: Audit[] = [];
  const records: Result<O>['records'] = [];
  const result = (status: Result<O>['status'], report?: O, proposal?: string): Result<O> => ({
    status,
    ...(report === undefined ? {} : { report }),
    ...(proposal === undefined ? {} : { proposal }),
    calls,
    cost,
    audit,
    records,
  });
  // Allowlist and limits are validated before any tool call. Cost uses illustrative units, not dollars.
  if (
    !/^[a-z0-9-]+$/.test(project.id) ||
    !integer(maxCalls, 0, 10) ||
    !integer(maxCost, 0, 20) ||
    !integer(maxRetries, 0, 2) ||
    !integer(transientFailures, 0, 10) ||
    resource !== project.id
  ) {
    audit.push({ step: 'read', outcome: 'denied' });
    return result('blocked');
  }
  const reserve = () => {
    if (calls >= maxCalls || cost + 2 > maxCost) return false;
    calls++;
    cost += 2;
    return true;
  };
  let read = false;
  for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
    if (!reserve()) {
      audit.push({ step: 'read', outcome: 'budget-exhausted' });
      return result('blocked');
    }
    const failure = attempt <= transientFailures;
    audit.push({ step: 'read', outcome: failure ? 'transient-failure' : 'ok', attempt });
    if (!failure) {
      read = true;
      break;
    }
  }
  if (!read) return result('blocked');
  // Mock read returns a copy so analysis cannot mutate the fixture.
  let report: O;
  try {
    report = project.analyze(structuredClone(options.input ?? project.fixture));
    requireValid(report !== undefined);
    audit.push({ step: 'analyze', outcome: 'ok' });
  } catch {
    audit.push({ step: 'analyze', outcome: 'invalid-input' });
    return result('invalid-input');
  }
  const action = 'mock.record:' + project.id;
  const proposal = createHash('sha256')
    .update(JSON.stringify({ version: 1, action, report }))
    .digest('hex');
  audit.push({ step: 'proposal', outcome: 'preview' });
  if (!approval) {
    audit.push({ step: 'approval', outcome: 'required' });
    return result('approval-required', report, proposal);
  }
  if (approval !== proposal) {
    audit.push({ step: 'approval', outcome: 'mismatch' });
    return result('blocked', report, proposal);
  }
  audit.push({ step: 'approval', outcome: 'matched' });
  if (!reserve()) {
    audit.push({ step: 'mock-write', outcome: 'budget-exhausted' });
    return result('blocked', report, proposal);
  }
  // The only write tool records into an ephemeral array, not a real issue, repo or deployment.
  records.push({ action, report: structuredClone(report) });
  audit.push({ step: 'mock-write', outcome: 'recorded' });
  return result('mock-recorded', report, proposal);
}
export function cli<I, O>(project: Project<I, O>) {
  const args = process.argv.slice(2);
  if (
    args.length !== 0 &&
    !(args.length === 2 && args[0] === '--approve' && /^[a-f0-9]{64}$/.test(args[1]))
  ) {
    console.error('Usage: node agent.ts [--approve <preview SHA-256>]');
    process.exitCode = 2;
    return;
  }
  const output = runProject(project, { approval: args[1] });
  console.log(JSON.stringify(output, null, 2));
  process.exitCode = ['blocked', 'invalid-input'].includes(output.status) ? 1 : 0;
}
