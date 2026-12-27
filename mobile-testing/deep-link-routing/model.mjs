// Original synthetic BookCart testing oracle for lesson 694. No native app or external service.
export function route(link, authorized) {
  if (typeof link !== 'string') return { kind: 'invalid' };
  const match = /^bookcart:\/\/order\/(O[1-9]\d*)$/.exec(link);
  if (!match || match[0] !== link) return { kind: 'invalid' };
  const id = match[1];
  return authorized.has(id) ? { kind: 'order', id } : { kind: 'forbidden' };
}
