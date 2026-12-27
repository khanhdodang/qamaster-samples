// Original synthetic BookCart testing oracle for lesson 705. No native app or external service.
export function step(state, event) {
  if (!['cart', 'address', 'payment', 'confirmed'].includes(state.screen))
    throw Error('unknown state');
  if (state.screen === 'confirmed') return state;
  if (state.screen === 'cart' && event.type === 'continue' && state.qty > 0)
    return { ...state, screen: 'address' };
  if (state.screen === 'address' && event.type === 'valid-address')
    return { ...state, screen: 'payment' };
  if (state.screen === 'payment' && event.type === 'back') return { ...state, screen: 'address' };
  if (state.screen === 'address' && event.type === 'back') return { ...state, screen: 'cart' };
  if (state.screen === 'payment' && event.type === 'declined')
    return { ...state, error: 'declined' };
  if (state.screen === 'payment' && event.type === 'approved' && /^O\d+$/.test(event.order))
    return { ...state, screen: 'confirmed', error: null, orders: [...state.orders, event.order] };
  return state;
}
