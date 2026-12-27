// Original synthetic BookCart testing oracle for lesson 714. No native app or external service.
export function evaluate(node) {
  if (
    !['button', 'toggle'].includes(node.role) ||
    ![node.width, node.height].every((v) => Number.isFinite(v) && v >= 0) ||
    typeof node.focusVisible !== 'boolean'
  )
    throw Error('invalid evidence');
  const issues = [];
  if (typeof node.name !== 'string' || !node.name.trim()) issues.push('name');
  if (node.width < 48 || node.height < 48) issues.push('target-size');
  if (node.role === 'toggle' && (typeof node.stateText !== 'string' || !node.stateText.trim()))
    issues.push('state');
  if (!node.focusVisible) issues.push('focus');
  return issues;
}
