// Original synthetic BookCart testing oracle for lesson 403. No native app or external service.
export function migrate(snapshot) {
  if (
    !snapshot ||
    ![1, 2].includes(snapshot.version) ||
    !['en', 'vi'].includes(snapshot.language) ||
    !Array.isArray(snapshot.cart)
  )
    throw Error('invalid snapshot');
  const ids = new Set();
  for (const row of snapshot.cart) {
    if (
      !row ||
      typeof row.id !== 'string' ||
      !row.id ||
      ids.has(row.id) ||
      !Number.isSafeInteger(row.qty) ||
      row.qty < 1
    )
      throw Error('invalid cart row');
    ids.add(row.id);
  }
  const currency =
    snapshot.version === 1 ? (snapshot.language === 'vi' ? 'VND' : 'USD') : snapshot.currency;
  if (!['USD', 'VND'].includes(currency)) throw Error('invalid currency');
  return {
    version: 2,
    cart: snapshot.cart.map(({ id, qty }) => ({ id, qty })),
    language: snapshot.language,
    currency,
  };
}
