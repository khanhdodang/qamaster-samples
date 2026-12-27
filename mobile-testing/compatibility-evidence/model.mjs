// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
const required = ['android-phone-26', 'android-tablet-35', 'ios-phone-16', 'ipad-18'];
export function evaluate({ build, rows }) {
  return required.filter(
    (cell) =>
      !rows.some((r) => r.cell === cell && r.build === build && r.result === 'pass') ||
      rows.some((r) => r.cell === cell && r.build === build && r.result === 'fail'),
  );
}
