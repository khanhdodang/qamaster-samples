import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Row = {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  build: string;
  steps: number;
  expected: boolean;
  actual: boolean;
  evidence: string;
  reproduced: boolean;
};
type Input = Row[];
type Output = { ready: string[]; needsReview: string[] };
export const project: Project<Input, Output> = {
  id: 'defect-triage-agent',
  fixture: [
    {
      id: 'D1',
      severity: 'critical',
      build: 'B1',
      steps: 3,
      expected: true,
      actual: true,
      evidence: 'E1',
      reproduced: true,
    },
    {
      id: 'D2',
      severity: 'high',
      build: 'B1',
      steps: 2,
      expected: true,
      actual: true,
      evidence: '',
      reproduced: false,
    },
  ],
  analyze: (rows: Input): Output => {
    const rank = ['critical', 'high', 'medium', 'low'];
    requireValid(Array.isArray(rows) && new Set(rows.map((r) => r.id)).size === rows.length);
    const ready: Row[] = [],
      needsReview: string[] = [];
    for (const r of rows) {
      requireValid(
        /^D\d+$/.test(r.id) &&
          rank.includes(r.severity) &&
          Number.isInteger(r.steps) &&
          r.steps >= 0,
      );
      const complete =
        /^B\d+$/.test(r.build) &&
        r.steps > 0 &&
        r.expected === true &&
        r.actual === true &&
        /^E\d+$/.test(r.evidence) &&
        r.reproduced === true;
      if (complete) ready.push(r);
      else needsReview.push(r.id);
    }
    return {
      ready: ready
        .sort(
          (a, b) => rank.indexOf(a.severity) - rank.indexOf(b.severity) || a.id.localeCompare(b.id),
        )
        .map((r) => r.id),
      needsReview,
    };
  },
};
if (isMain(import.meta.url)) cli(project);
