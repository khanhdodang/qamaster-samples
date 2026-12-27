import {
  rankRisks,
  validatePortfolio,
  planWindow,
  releaseDecision,
  OrderModel,
} from './architecture.mjs';
import { risks, edges, tests, priority, gates, twoWeekTests } from './fixture.mjs';
const now = '2026-12-01T00:00:00Z',
  decisionOwner = 'product-owner';
const window = planWindow(tests, priority, 30);
const observations = window.chosen.map((id) => ({
  id,
  status: 'pass',
  evidence: 'synthetic illustrative ' + id,
}));
const release = releaseDecision({
  required: gates,
  observations,
  exceptions: [],
  now,
  rollbackReady: true,
  decisionOwner,
  summary: { passed: 97, total: 100 },
});
const order = new OrderModel();
order.charge('O1', 'K1', 990);
order.charge('O1', 'K1', 990);
order.inventory('O1', 'E1');
order.notify(false, 3);
console.log(
  JSON.stringify(
    {
      scope: 'synthetic model and planning estimates, not release or deployed service evidence',
      rankedRisks: rankRisks(risks),
      portfolio: validatePortfolio(risks, edges, tests),
      twoWeekPlan: planWindow(
        twoWeekTests,
        twoWeekTests.map((t) => t.id),
        4800,
      ),
      window,
      release,
      capstone: {
        stock: order.stock,
        charges: [...order.charges.values()],
        orders: [...order.orders.values()],
        notifications: order.notifications,
        trace: order.trace,
      },
    },
    null,
    2,
  ),
);
