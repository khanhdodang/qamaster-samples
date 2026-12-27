// Original synthetic BookCart testing oracle for lesson 697. No native app or external service.
export function uninstall(state) {
  return { installed: false, local: null, server: state.server };
}
export function reinstall(state) {
  if (state.installed) throw Error('already installed');
  return { installed: true, local: { draft: null, account: null }, server: state.server };
}
export function signIn(state, account) {
  if (!state.installed || !state.local || !/^A\d+$/.test(account)) throw Error('invalid sign-in');
  return { ...state, local: { draft: null, account } };
}
export function visibleOrders(state) {
  if (!state.installed || !state.local?.account) return [];
  return state.server
    .filter((order) => order.account === state.local.account)
    .map((order) => order.id);
}
