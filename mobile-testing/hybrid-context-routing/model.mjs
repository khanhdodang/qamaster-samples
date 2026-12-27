// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ contexts, checkFails }) {
  const picked = contexts.filter((c) => /^WEBVIEW_com\.example\.bookcart(?::\d+)?$/.test(c));
  if (!contexts.includes('NATIVE_APP') || picked.length !== 1)
    return { status: 'blocked', switches: [] };
  const switches = [picked[0]];
  let status = 'pass';
  try {
    if (checkFails) throw Error('check');
  } catch {
    status = 'failed';
  } finally {
    switches.push('NATIVE_APP');
  }
  return { status, switches };
}
