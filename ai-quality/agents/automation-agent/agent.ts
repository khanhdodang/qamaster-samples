import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = { target: string; status: number; quantity: unknown };
type Output = { assertions: { name: string; expected: string; pass: boolean }[]; passed: boolean };
export const project: Project<Input, Output> = {
  id: 'automation-agent',
  fixture: {
    target: 'mock:bookcart',
    status: 200,
    quantity: 2,
  },
  analyze: (r: Input): Output => {
    requireValid(r.target === 'mock:bookcart' && Number.isInteger(r.status));
    const assertions = [
      { name: 'status', expected: '200', pass: r.status === 200 },
      {
        name: 'quantity',
        expected: 'integer 0..99',
        pass:
          typeof r.quantity === 'number' &&
          Number.isInteger(r.quantity) &&
          r.quantity >= 0 &&
          r.quantity <= 99,
      },
    ];
    return { assertions, passed: assertions.every((a) => a.pass) };
  },
};
if (isMain(import.meta.url)) cli(project);
