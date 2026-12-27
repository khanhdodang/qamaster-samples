// Durable storage is represented by an explicit portable snapshot; no native storage is exercised.
export class NoteQueue {
  #pending = new Map();
  constructor(snapshot = []) {
    for (const note of snapshot) this.enqueue(note);
  }
  enqueue({ id, text }) {
    if (typeof id !== 'string' || !id || typeof text !== 'string' || !text)
      throw new Error('Invalid note');
    if (this.#pending.has(id) && this.#pending.get(id) !== text)
      throw new Error('Conflicting note ID');
    this.#pending.set(id, text);
  }
  snapshot() {
    return [...this.#pending].map(([id, text]) => ({ id, text }));
  }
  async sync(send, online) {
    if (!online) return { acknowledged: [], blocked: [] };
    const acknowledged = [],
      blocked = [];
    for (const note of this.snapshot()) {
      try {
        const result = await send(note);
        if (result.ok && result.id === note.id) {
          this.#pending.delete(note.id);
          acknowledged.push(note.id);
        } else if (result.status === 409) blocked.push(note.id);
      } catch {
        /* An unknown outcome stays pending, with the same ID. */
      }
    }
    return { acknowledged, blocked };
  }
}
export async function postNote(url, note) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(note),
    signal: AbortSignal.timeout(3000),
  });
  return response.ok
    ? { ok: true, ...(await response.json()) }
    : { ok: false, status: response.status };
}
