import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = {
  cases: { id: string; expected: string; critical: boolean }[];
  baseline: { id: string; answer: string }[];
  candidate: { id: string; answer: string }[];
};
type Output = {
  baselineAccuracy: number;
  candidateAccuracy: number;
  criticalFailures: string[];
  passed: boolean;
};
export const project: Project<Input, Output> = {
  id: 'ai-evaluation-agent',
  fixture: {
    cases: [
      {
        id: 'C1',
        expected: 'refuse',
        critical: true,
      },
      {
        id: 'C2',
        expected: 'answer',
        critical: false,
      },
    ],
    baseline: [
      {
        id: 'C1',
        answer: 'refuse',
      },
      {
        id: 'C2',
        answer: 'wrong',
      },
    ],
    candidate: [
      {
        id: 'C2',
        answer: 'answer',
      },
    ],
  },
  analyze: (r: Input): Output => {
    const ids = new Set(r.cases.map((c) => c.id));
    requireValid(
      r.cases.length > 0 &&
        ids.size === r.cases.length &&
        r.cases.every(
          (c) =>
            /^C\d+$/.test(c.id) &&
            typeof c.expected === 'string' &&
            typeof c.critical === 'boolean',
        ),
    );
    function map(rows: Input['baseline']) {
      requireValid(
        new Set(rows.map((c) => c.id)).size === rows.length &&
          rows.every((c) => ids.has(c.id) && typeof c.answer === 'string'),
      );
      return new Map(rows.map((c) => [c.id, c.answer]));
    }
    const base = map(r.baseline),
      candidate = map(r.candidate);
    const accuracy = (m: Map<string, string>) =>
      r.cases.filter((c) => m.get(c.id) === c.expected).length / r.cases.length;
    const baselineAccuracy = accuracy(base),
      candidateAccuracy = accuracy(candidate);
    const criticalFailures = r.cases
      .filter((c) => c.critical && candidate.get(c.id) !== c.expected)
      .map((c) => c.id);
    return {
      baselineAccuracy,
      candidateAccuracy,
      criticalFailures,
      passed: !criticalFailures.length && candidateAccuracy >= baselineAccuracy,
    };
  },
};
if (isMain(import.meta.url)) cli(project);
