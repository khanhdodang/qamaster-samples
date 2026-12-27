// Original synthetic BookCart testing oracle for lesson 693. No native app or external service.
export function receive(inbox, event, allowed) {
  if (
    !event ||
    !/^N\d+$/.test(event.id) ||
    !/^O\d+$/.test(event.order) ||
    typeof allowed !== 'boolean'
  )
    throw Error('invalid event');
  const old = inbox.find((x) => x.id === event.id);
  if (old) return { inbox, banner: false, conflict: old.order !== event.order };
  return {
    inbox: [...inbox, { id: event.id, order: event.order }],
    banner: allowed,
    conflict: false,
  };
}
