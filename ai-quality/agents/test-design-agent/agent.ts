import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = { id: string; min: number; max: number };
type Output = { source: string; quantity: number; accepted: boolean }[];
export const project: Project<Input, Output> = {
  id: 'test-design-agent',
  fixture: {
    id: 'R10',
    min: 1,
    max: 5,
  },
  analyze: (r: Input): Output => {
    requireValid(
      /^R\d+$/.test(r.id) &&
        Number.isSafeInteger(r.min) &&
        Number.isSafeInteger(r.max) &&
        r.min >= 1 &&
        r.max >= r.min &&
        r.max <= 10000,
    );
    return [...new Set([r.min - 1, r.min, Math.floor((r.min + r.max) / 2), r.max, r.max + 1])].map(
      (quantity) => ({ source: r.id, quantity, accepted: quantity >= r.min && quantity <= r.max }),
    );
  },
};
if (isMain(import.meta.url)) cli(project);
