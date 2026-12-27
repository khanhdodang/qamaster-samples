import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = { ms: number; ok: boolean }[];
type Output = { p95: number; errorPercent: number; passed: boolean };
export const project: Project<Input, Output> = {
  id: 'performance-agent',
  fixture: [
    {
      ms: 100,
      ok: true,
    },
    {
      ms: 150,
      ok: true,
    },
    {
      ms: 250,
      ok: true,
    },
    {
      ms: 600,
      ok: false,
    },
  ],
  analyze: (rows: Input): Output => {
    requireValid(
      Array.isArray(rows) &&
        rows.length > 0 &&
        rows.length <= 10000 &&
        rows.every((r) => Number.isFinite(r.ms) && r.ms >= 0 && typeof r.ok === 'boolean'),
    );
    const sorted = rows.map((r) => r.ms).sort((a, b) => a - b);
    const p95 = sorted[Math.ceil(rows.length * 0.95) - 1],
      errorPercent = (100 * rows.filter((r) => !r.ok).length) / rows.length;
    return { p95, errorPercent, passed: p95 <= 500 && errorPercent <= 1 };
  },
};
if (isMain(import.meta.url)) cli(project);
