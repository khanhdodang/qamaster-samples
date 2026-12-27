// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ target, views }) {
  for (let i = 0; i < Math.min(views.length, 4); i++) {
    if (views[i].includes(target)) return { status: 'found', swipes: i };
    if (i && JSON.stringify(views[i]) === JSON.stringify(views[i - 1]))
      return { status: 'stuck', swipes: i };
  }
  return { status: 'not-found', swipes: Math.max(0, Math.min(views.length - 1, 3)) };
}
