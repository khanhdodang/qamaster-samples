// Original synthetic BookCart testing oracle for lesson 406. No native app or external service.
export function transition(state, event) {
  switch (event.type) {
    case 'submit':
      if (state.pending || !state.draft || !event.id) return state;
      return { ...state, pending: event.id };
    case 'background':
      return { ...state, visibility: 'background' };
    case 'terminate':
      return { ...state, visibility: 'stopped' };
    case 'resume':
      return { ...state, visibility: 'foreground' };
    case 'confirm':
      if (!state.pending || event.id !== state.pending || !event.order) return state;
      return { ...state, draft: null, pending: null, order: event.order };
    default:
      throw Error('unknown event');
  }
}
export function nextAction(state) {
  return state.visibility === 'foreground' && state.pending
    ? { type: 'query-status', id: state.pending }
    : null;
}
