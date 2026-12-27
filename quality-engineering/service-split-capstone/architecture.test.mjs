import test from 'node:test';
import assert from 'node:assert/strict';
import {
  rankRisks,
  validatePortfolio,
  planWindow,
  releaseDecision,
  OrderModel,
} from './architecture.mjs';
import { risks, edges, tests, priority, gates, twoWeekTests } from './fixture.mjs';
test('238 ranks source risk examples 60,36,8 and names owners', () => {
  const ranked = rankRisks(risks);
  assert.deepEqual(
    ['double-charge', 'lost-inventory', 'delayed-email'].map(
      (id) => ranked.find((r) => r.id === id).score,
    ),
    [60, 36, 8],
  );
  assert.equal(ranked[0].id, 'double-charge');
  assert(ranked.every((r) => r.owner));
  assert.throws(() => rankRisks([{ ...risks[0], detectability: 0 }]));
  assert.throws(() => rankRisks([risks[0], risks[0]]));
});
test('239 contract seam map honors exact owners and critical risks', () => {
  assert.deepEqual(validatePortfolio(risks, edges, tests), {
    missingEdges: [],
    uncoveredRisks: [],
  });
  const changed = tests.map((t) => (t.id === 'payment-contract' ? { ...t, owner: 'web' } : t));
  assert.deepEqual(validatePortfolio(risks, edges, changed).missingEdges, ['orders-payments']);
  const noAuth = tests.filter((t) => t.id !== 'auth-check');
  assert.deepEqual(validatePortfolio(risks, edges, noAuth).uncoveredRisks, ['auth-scope']);
});
test('239 no slow e2e case replaces owned service contracts', () => {
  const onlyE2e = tests.filter((t) => t.level === 'e2e');
  assert.equal(validatePortfolio(risks, edges, onlyE2e).missingEdges.length, 3);
  assert.throws(() => validatePortfolio(risks, edges, [...tests, tests[0]]));
});
test('239 two-week service split plan protects seam evidence and defers explicit label risk', () => {
  const p = planWindow(
    twoWeekTests,
    twoWeekTests.map((t) => t.id),
    10 * 480,
  );
  assert.equal(p.used, 4800);
  assert.equal(p.chosen.length, 6);
  assert.deepEqual(p.deferred, [{ id: 'shipping-label-format-matrix', reason: 'window-budget' }]);
});
test('245 30-minute window protects changed payment and shared auth before footer', () => {
  const p = planWindow(tests, priority, 30);
  assert.deepEqual(p.chosen, ['payment-retry', 'auth-check', 'payment-contract']);
  assert.equal(p.used, 30);
  assert(
    p.deferred.some((x) => x.id === 'checkout-recovery' && x.reason === 'dependency-not-ready'),
  );
  assert(p.deferred.some((x) => x.id === 'footer-visual' && x.reason === 'window-budget'));
  assert.throws(() => planWindow(tests, priority.slice(1), 30));
});
const now = '2026-12-01T00:00:00Z',
  decisionOwner = 'product-owner';
const allPass = gates.map((g) => ({
  id: g.id,
  status: 'pass',
  evidence: 'synthetic report ' + g.id,
}));
const accept = (gateId, patch = {}) => ({
  gateId,
  owner: decisionOwner,
  approved: true,
  reason: 'documented lower risk',
  mitigation: 'monitor and retest',
  expiresAt: '2026-12-08T00:00:00Z',
  ...patch,
});
const decide = (observations, exceptions = [], rollbackReady = true) =>
  releaseDecision({ required: gates, observations, exceptions, now, rollbackReady, decisionOwner });
test('250 97/100 summary does not override blocked idempotency evidence', () => {
  const blocked = allPass.map((o) =>
    o.id === 'payment-retry' ? { ...o, status: 'blocked', evidence: '' } : o,
  );
  const outcome = releaseDecision({
    required: gates,
    observations: blocked,
    exceptions: [accept('payment-retry')],
    now,
    rollbackReady: true,
    decisionOwner,
    summary: { passed: 97, total: 100 },
  });
  assert.equal(outcome.recommendation, 'HOLD');
  assert.deepEqual(outcome.findings, [{ id: 'payment-retry', kind: 'hold', reason: 'blocked' }]);
});
test('250 noncritical exception needs named authority, expiry, mitigation, reason', () => {
  const missing = allPass.filter((o) => o.id !== 'footer-visual');
  assert.equal(decide(missing).recommendation, 'HOLD');
  for (const patch of [
    { owner: 'someone-else' },
    { approved: false },
    { expiresAt: now },
    { mitigation: '' },
    { reason: '' },
  ])
    assert.equal(decide(missing, [accept('footer-visual', patch)]).recommendation, 'HOLD');
  const ok = decide(missing, [accept('footer-visual')]);
  assert.equal(ok.recommendation, 'RECOMMEND_RELEASE');
  assert.equal(ok.findings[0].kind, 'accepted-residual-risk');
});
test('250 absent rollback and a pass without evidence remain independent holds', () => {
  const blank = allPass.map((o) => (o.id === 'shipping-contract' ? { ...o, evidence: '' } : o));
  assert.deepEqual(
    decide(blank, [], false).findings.map((x) => x.id),
    ['rollback', 'shipping-contract'],
  );
  assert.equal(decide(allPass).recommendation, 'RECOMMEND_RELEASE');
  assert.throws(() => decide([...allPass, allPass[0]]));
});
test('295 duplicate response and delayed inventory converge to one payment and shipment', () => {
  const m = new OrderModel();
  const first = m.charge('O1', 'K1', 990);
  assert.deepEqual(m.charge('O1', 'K1', 990), first);
  assert.equal(m.orders.get('O1').state, 'pending');
  assert.equal(m.charges.size, 1);
  m.inventory('O1', 'E1');
  m.inventory('O1', 'E1');
  assert.equal(m.stock, 0);
  assert.equal(m.orders.get('O1').state, 'ready-to-ship');
  assert.equal(m.trace.filter((x) => x.event === 'shipping-requested').length, 1);
  assert.equal(m.notifications.length, 1);
  assert.throws(() => m.charge('O1', 'K1', 991));
  assert.throws(() => m.charge('O1', 'K2', 990));
  assert.throws(() => m.inventory('O2', 'E1'));
});
test('295 reversed event order and notification outage preserve business state and bounded retry evidence', () => {
  const m = new OrderModel();
  m.inventory('O1', 'E1');
  m.charge('O1', 'K1', 990);
  m.notify(false, 3);
  m.notify(false, 3);
  assert.equal(m.notifyAttempts, 3);
  assert.equal(m.notifications[0].state, 'dead-letter');
  assert.equal(m.orders.get('O1').state, 'ready-to-ship');
  assert.equal(m.charges.size, 1);
  assert.equal(m.stock, 0);
  assert.deepEqual(m.trace.at(-1), { orderId: 'O1', event: 'notification-exhausted', attempts: 3 });
});
test('295 healthy notification succeeds and replay does not resend', () => {
  const m = new OrderModel();
  m.inventory('O1', 'E1');
  m.charge('O1', 'K1', 990);
  m.notify(true);
  m.notify(true);
  assert.equal(m.notifyAttempts, 1);
  assert.equal(m.notifications[0].state, 'sent');
  assert.equal(m.trace.filter((e) => e.event === 'notification-sent').length, 1);
});

test('295 missing dependency at declared deadline compensates exactly once and blocks late shipment', () => {
  const paid = new OrderModel();
  paid.charge('O1', 'K1', 990);
  paid.cancelAfterDeadline('O1');
  paid.cancelAfterDeadline('O1');
  assert.deepEqual([...paid.refunds.values()], [{ orderId: 'O1', amount: 990 }]);
  assert.equal(paid.stock, 1);
  assert.equal(paid.orders.get('O1').state, 'cancelled');
  assert.throws(() => paid.inventory('O1', 'E1'));
  assert.equal(paid.notifications.length, 0);
  const reserved = new OrderModel();
  reserved.inventory('O2', 'E2');
  reserved.cancelAfterDeadline('O2');
  reserved.cancelAfterDeadline('O2');
  assert.equal(reserved.stock, 1);
  assert.equal(reserved.refunds.size, 0);
  assert.throws(() => reserved.charge('O2', 'K2', 990));
});
