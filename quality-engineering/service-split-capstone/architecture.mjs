// Synthetic architecture decision model: no external services, no deployment.
const levels = new Set(['unit', 'contract', 'integration', 'e2e', 'visual', 'operational']);
export function rankRisks(risks) {
  const ids = new Set();
  return risks
    .map((r) => {
      if (typeof r.id !== 'string' || !r.id || ids.has(r.id) || !r.owner)
        throw Error('risk identity/owner');
      ids.add(r.id);
      for (const field of ['impact', 'likelihood', 'detectability'])
        if (!Number.isInteger(r[field]) || r[field] < 1 || r[field] > 5)
          throw Error('ordinal risk range');
      // Detectability=5 is difficult to detect; this is an ordinal prioritization aid, not probability.
      return { ...r, score: r.impact * r.likelihood * r.detectability };
    })
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}
export function validatePortfolio(risks, edges, tests) {
  const riskIds = new Set(risks.map((r) => r.id)),
    testIds = new Set();
  for (const t of tests) {
    if (
      !t.id ||
      testIds.has(t.id) ||
      !levels.has(t.level) ||
      !t.owner ||
      !Number.isInteger(t.minutes) ||
      t.minutes <= 0 ||
      !Array.isArray(t.risks) ||
      !t.risks.length ||
      t.risks.some((id) => !riskIds.has(id))
    )
      throw Error('test identity/scope');
    testIds.add(t.id);
  }
  const missingEdges = edges
    .filter(
      (e) =>
        !tests.some(
          (t) =>
            t.level === 'contract' &&
            t.edge === e.id &&
            t.owner === e.owner &&
            t.risks.includes(e.risk),
        ),
    )
    .map((e) => e.id);
  const uncoveredRisks = risks
    .filter((r) => r.critical && !tests.some((t) => t.risks.includes(r.id) && t.level !== 'visual'))
    .map((r) => r.id);
  return { missingEdges, uncoveredRisks };
}
export function planWindow(tests, priority, budgetMinutes) {
  if (!Number.isInteger(budgetMinutes) || budgetMinutes < 0) throw Error('budget');
  const byId = new Map(tests.map((t) => [t.id, t])),
    chosen = [],
    deferred = [];
  if (
    byId.size !== tests.length ||
    new Set(priority).size !== priority.length ||
    priority.length !== tests.length ||
    priority.some((id) => !byId.has(id))
  )
    throw Error('priority must list each test once');
  let left = budgetMinutes;
  for (const id of priority) {
    const t = byId.get(id);
    if (!Number.isInteger(t.minutes) || t.minutes <= 0) throw Error('test duration');
    if (t.ready === false) deferred.push({ id, reason: 'dependency-not-ready' });
    else if (t.minutes > left) deferred.push({ id, reason: 'window-budget' });
    else {
      chosen.push(id);
      left -= t.minutes;
    }
  }
  return { chosen, deferred, used: budgetMinutes - left, left };
}
export function releaseDecision({
  required,
  observations,
  exceptions,
  now,
  rollbackReady,
  decisionOwner,
}) {
  const findings = [];
  if (!decisionOwner || !Number.isFinite(Date.parse(now))) throw Error('decision context');
  const obs = new Map();
  for (const o of observations) {
    if (obs.has(o.id) || !['pass', 'fail', 'blocked', 'not-run'].includes(o.status))
      throw Error('observation identity/status');
    obs.set(o.id, o);
  }
  if (new Set(required.map((r) => r.id)).size !== required.length)
    throw Error('duplicate required gate');
  if (!rollbackReady)
    findings.push({ id: 'rollback', kind: 'hold', reason: 'rollback evidence absent' });
  for (const gate of required) {
    const o = obs.get(gate.id);
    if (o?.status === 'pass' && o.evidence?.trim()) continue;
    // Critical gates are non-waivable in this exercise's explicit policy.
    const exception = exceptions.find(
      (x) =>
        x.gateId === gate.id &&
        x.approved === true &&
        x.owner === decisionOwner &&
        x.mitigation?.trim() &&
        x.reason?.trim() &&
        Number.isFinite(Date.parse(x.expiresAt)) &&
        Date.parse(x.expiresAt) > Date.parse(now),
    );
    if (!gate.critical && exception)
      findings.push({
        id: gate.id,
        kind: 'accepted-residual-risk',
        reason: exception.reason,
        owner: exception.owner,
        expiresAt: exception.expiresAt,
        mitigation: exception.mitigation,
      });
    else
      findings.push({
        id: gate.id,
        kind: 'hold',
        reason: o?.status === 'pass' ? 'pass has no evidence' : (o?.status ?? 'missing'),
      });
  }
  return {
    recommendation: findings.some((x) => x.kind === 'hold') ? 'HOLD' : 'RECOMMEND_RELEASE',
    owner: decisionOwner,
    findings,
  };
}
// In-memory service seam model, not a live microservice integration.
export class OrderModel {
  constructor() {
    this.orders = new Map();
    this.charges = new Map();
    this.stock = 1;
    this.events = new Map();
    this.refunds = new Map();
    this.notifications = [];
    this.notifyAttempts = 0;
    this.trace = [];
  }
  order(id) {
    if (!this.orders.has(id))
      this.orders.set(id, { id, state: 'pending', reserved: false, paid: false, shipped: false });
    return this.orders.get(id);
  }
  charge(id, key, amount) {
    if (!Number.isInteger(amount) || amount <= 0) throw Error('minor-unit amount');
    if (this.charges.has(key)) {
      const old = this.charges.get(key);
      if (old.orderId !== id || old.amount !== amount) throw Error('idempotency conflict');
      return old;
    }
    const o = this.order(id);
    if (o.state === 'cancelled') throw Error('cancelled order');
    if (o.paid) throw Error('order already paid by another key');
    const result = { orderId: id, amount, key };
    this.charges.set(key, result);
    o.paid = true;
    this.trace.push({ orderId: id, event: 'payment-captured', key });
    this.reconcile(o);
    return result;
  }
  inventory(id, eventId) {
    const o = this.order(id);
    if (this.events.has(eventId)) {
      if (this.events.get(eventId) !== id) throw Error('event identity conflict');
      return;
    }
    if (o.state === 'cancelled') throw Error('cancelled order');
    if (o.reserved) throw Error('duplicate inventory event with new ID');
    if (this.stock < 1) throw Error('out of stock');
    this.events.set(eventId, id);
    this.stock--;
    o.reserved = true;
    this.trace.push({ orderId: id, event: 'inventory-reserved', eventId });
    this.reconcile(o);
  }
  reconcile(o) {
    if (o.paid && o.reserved && !o.shipped) {
      o.state = 'ready-to-ship';
      o.shipped = true;
      this.trace.push({ orderId: o.id, event: 'shipping-requested' });
      this.notifications.push({ orderId: o.id, state: 'pending', attempts: 0 });
    }
  }
  cancelAfterDeadline(id) {
    const o = this.orders.get(id);
    if (!o || o.shipped) throw Error('not an incomplete order');
    if (o.state === 'cancelled') return;
    if (o.paid) {
      const charge = [...this.charges.values()].find((x) => x.orderId === id);
      this.refunds.set(charge.key, { orderId: id, amount: charge.amount });
      this.trace.push({ orderId: id, event: 'payment-refunded', key: charge.key });
    }
    if (o.reserved) {
      this.stock++;
      o.reserved = false;
      this.trace.push({ orderId: id, event: 'inventory-released' });
    }
    o.state = 'cancelled';
    this.trace.push({ orderId: id, event: 'deadline-cancelled' });
  }
  notify(available, maxAttempts = 3) {
    if (!Number.isInteger(maxAttempts) || maxAttempts < 1) throw Error('retry limit');
    for (const row of this.notifications) {
      while (row.state === 'pending' && row.attempts < maxAttempts) {
        row.attempts++;
        this.notifyAttempts++;
        if (available) {
          row.state = 'sent';
          this.trace.push({ orderId: row.orderId, event: 'notification-sent' });
        }
      }
      if (row.state === 'pending') {
        row.state = 'dead-letter';
        this.trace.push({
          orderId: row.orderId,
          event: 'notification-exhausted',
          attempts: row.attempts,
        });
      }
    }
  }
}
