import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = {
  requirements: string[];
  tests: { id: string; source: string; status: 'pass' | 'fail' | 'pending' }[];
};
type Output = { source: string; status: string }[];
export const project: Project<Input, Output> = {
  id: 'coverage-agent',
  fixture: {
    requirements: ['R1', 'R2', 'R3', 'R4'],
    tests: [
      {
        id: 'T1',
        source: 'R1',
        status: 'pass',
      },
      {
        id: 'T2',
        source: 'R2',
        status: 'pending',
      },
      {
        id: 'T3',
        source: 'R4',
        status: 'pass',
      },
      {
        id: 'T4',
        source: 'R4',
        status: 'fail',
      },
    ],
  },
  analyze: (r: Input): Output => {
    const known = new Set(r.requirements);
    requireValid(
      known.size === r.requirements.length &&
        r.requirements.every((x) => /^R\d+$/.test(x)) &&
        new Set(r.tests.map((t) => t.id)).size === r.tests.length &&
        r.tests.every(
          (t) =>
            /^T\d+$/.test(t.id) &&
            known.has(t.source) &&
            ['pass', 'fail', 'pending'].includes(t.status),
        ),
    );
    return r.requirements.map((source) => {
      const rows = r.tests.filter((t) => t.source === source);
      return {
        source,
        status:
          rows.length === 0
            ? 'missing'
            : rows.some((t) => t.status === 'fail')
              ? 'failing'
              : rows.some((t) => t.status === 'pending')
                ? 'unexecuted'
                : 'passing',
      };
    });
  },
};
if (isMain(import.meta.url)) cli(project);
