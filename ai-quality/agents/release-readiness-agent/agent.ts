import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = {
  build: string;
  evidence: { build: string; kind: string; status: 'pass' | 'fail' }[];
  criticalOpen: string[];
};
type Output = { recommendation: string; blockers: string[] };
export const project: Project<Input, Output> = {
  id: 'release-readiness-agent',
  fixture: {
    build: 'B2',
    evidence: [
      {
        build: 'B2',
        kind: 'smoke',
        status: 'pass',
      },
      {
        build: 'B2',
        kind: 'regression',
        status: 'pass',
      },
      {
        build: 'B1',
        kind: 'privacy',
        status: 'pass',
      },
    ],
    criticalOpen: ['D1'],
  },
  analyze: (r: Input): Output => {
    const required = ['smoke', 'regression', 'privacy', 'rollback'];
    requireValid(
      /^B\d+$/.test(r.build) &&
        r.evidence.every(
          (e) =>
            /^B\d+$/.test(e.build) &&
            required.includes(e.kind) &&
            ['pass', 'fail'].includes(e.status),
        ) &&
        r.criticalOpen.every((d) => /^D\d+$/.test(d)),
    );
    const blockers: string[] = [];
    for (const kind of required) {
      const rows = r.evidence.filter((e) => e.build === r.build && e.kind === kind);
      if (rows.some((e) => e.status === 'fail')) blockers.push(kind + ':failed');
      else if (!rows.some((e) => e.status === 'pass')) blockers.push(kind + ':missing');
    }
    blockers.push(...[...new Set(r.criticalOpen)].sort().map((d) => 'critical:' + d));
    return { recommendation: blockers.length ? 'block' : 'human-review', blockers };
  },
};
if (isMain(import.meta.url)) cli(project);
