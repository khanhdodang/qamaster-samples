// Synthetic policy only. Actor role, tenant and identifier are supplied by a trusted test fixture.
export function allowed(actor, action, record) {
  if (!actor || !record || actor.tenant !== record.tenant) return false;
  if (!['viewer', 'editor'].includes(actor.role)) return false;
  if (action === 'read')
    return (
      record.classification === 'public' ||
      (actor.role === 'editor' && record.assignee === actor.id)
    );
  if (action === 'update') return actor.role === 'editor' && record.assignee === actor.id;
  return false;
}

export function createService(initial) {
  const records = new Map(initial.map((record) => [record.id, structuredClone(record)]));
  return {
    read(actor, id) {
      const record = records.get(id);
      if (!allowed(actor, 'read', record)) return { status: 403 };
      return { status: 200, body: structuredClone(record) };
    },
    update(actor, id, title) {
      const record = records.get(id);
      if (!allowed(actor, 'update', record)) return { status: 403 };
      if (typeof title !== 'string' || !title.trim()) return { status: 400 };
      record.title = title;
      return { status: 200, body: structuredClone(record) };
    },
    snapshot() {
      return structuredClone([...records.values()]);
    },
  };
}
