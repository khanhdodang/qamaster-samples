// Original synthetic BookCart testing oracle for lesson 704. No native app or external service.
export function editQuantity(old, text) {
  if (!Number.isSafeInteger(old) || old < 1 || old > 99) throw Error('invalid stored quantity');
  if (typeof text !== 'string' || !/^[1-9][0-9]?$/.test(text) || text.trim() !== text)
    return { accepted: false, value: old };
  return { accepted: true, value: Number(text) };
}
