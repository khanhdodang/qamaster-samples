import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = { id: string; signals: string[] }[];
type Output = { id: string; classification: string; evidence: string[] }[];
export const project: Project<Input, Output> = {
  id: 'failure-classifier-agent',
  fixture: [
    {
      id: 'F1',
      signals: ['ASSERT_PRODUCT'],
    },
    {
      id: 'F2',
      signals: ['LOCATOR_STALE', 'RUNNER_DOWN'],
    },
  ],
  analyze: (rows: Input): Output => {
    const map: Record<string, string> = {
      ASSERT_PRODUCT: 'product',
      LOCATOR_STALE: 'test',
      RUNNER_DOWN: 'environment',
    };
    requireValid(Array.isArray(rows) && new Set(rows.map((r) => r.id)).size === rows.length);
    return rows.map((r) => {
      requireValid(
        /^F\d+$/.test(r.id) &&
          Array.isArray(r.signals) &&
          r.signals.every((s) => Object.hasOwn(map, s)),
      );
      const evidence = [...new Set(r.signals)].sort();
      const kinds = [...new Set(evidence.map((s) => map[s]))];
      return { id: r.id, classification: kinds.length === 1 ? kinds[0] : 'needs-review', evidence };
    });
  },
};
if (isMain(import.meta.url)) cli(project);
