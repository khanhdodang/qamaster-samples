export function extractValue(body, key) {
  let parsed;
  try {
    parsed = JSON.parse(body);
  } catch {
    return null;
  }
  const value = parsed && typeof parsed === 'object' ? parsed[key] : undefined;
  return typeof value === 'string' && value.length > 0 ? value : null;
}
export function authHeader(token) {
  if (typeof token !== 'string' || token.length === 0) throw new Error('token is required');
  return { Authorization: `Bearer ${token}` };
}
export function correlate(responses, key) {
  for (const body of responses) {
    const value = extractValue(body, key);
    if (value !== null) return value;
  }
  throw new Error(`correlation failed: ${key} not found`);
}
