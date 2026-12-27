import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = { id: string; text: string; checks: string[] }[];
type Output = { source: string; kind: string; detail: string }[];
export const project: Project<Input, Output> = {
  id: 'requirements-agent',
  fixture: [
    {
      id: 'R1',
      text: 'Checkout is fast',
      checks: [],
    },
    {
      id: 'R2',
      text: 'Reject empty cart',
      checks: ['Show empty-cart message'],
    },
  ],
  analyze: (rows: Input): Output => {
    requireValid(Array.isArray(rows) && new Set(rows.map((r) => r.id)).size === rows.length);
    return rows.flatMap((r) => {
      requireValid(
        /^R\d+$/.test(r.id) &&
          typeof r.text === 'string' &&
          Array.isArray(r.checks) &&
          r.checks.every((c) => typeof c === 'string' && c.trim()),
      );
      const out: Output = [];
      for (const word of ['fast', 'easy', 'seamless', 'appropriate'])
        if (new RegExp('\\b' + word + '\\b', 'i').test(r.text))
          out.push({ source: r.id, kind: 'vague', detail: word });
      if (!r.checks.length)
        out.push({ source: r.id, kind: 'missing-check', detail: 'human clarification required' });
      return out;
    });
  },
};
if (isMain(import.meta.url)) cli(project);
