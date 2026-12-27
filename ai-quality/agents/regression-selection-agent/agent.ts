import { cli, isMain, requireValid, type Project } from '../runtime.ts';
type Input = {
  components: string[];
  edges: [string, string][];
  changed: string[];
  tests: { id: string; component: string; smoke: boolean }[];
};
type Output = { affected: string[]; selected: string[] };
export const project: Project<Input, Output> = {
  id: 'regression-selection-agent',
  fixture: {
    components: ['catalog', 'cart', 'checkout', 'login'],
    edges: [
      ['catalog', 'cart'],
      ['cart', 'checkout'],
    ],
    changed: ['catalog'],
    tests: [
      {
        id: 'T1',
        component: 'catalog',
        smoke: false,
      },
      {
        id: 'T2',
        component: 'cart',
        smoke: false,
      },
      {
        id: 'T3',
        component: 'checkout',
        smoke: false,
      },
      {
        id: 'T4',
        component: 'login',
        smoke: true,
      },
    ],
  },
  analyze: (r: Input): Output => {
    const known = new Set(r.components);
    requireValid(
      known.size === r.components.length &&
        r.changed.every((c) => known.has(c)) &&
        r.edges.every((e) => e.length === 2 && e.every((c) => known.has(c))) &&
        r.tests.every(
          (t) => known.has(t.component) && /^T\d+$/.test(t.id) && typeof t.smoke === 'boolean',
        ) &&
        new Set(r.tests.map((t) => t.id)).size === r.tests.length,
    );
    const affected = new Set(r.changed),
      queue = [...affected];
    while (queue.length) {
      const c = queue.shift()!;
      for (const [from, to] of r.edges)
        if (from === c && !affected.has(to)) {
          affected.add(to);
          queue.push(to);
        }
    }
    return {
      affected: [...affected].sort(),
      selected: r.tests
        .filter((t) => t.smoke || affected.has(t.component))
        .map((t) => t.id)
        .sort(),
    };
  },
};
if (isMain(import.meta.url)) cli(project);
