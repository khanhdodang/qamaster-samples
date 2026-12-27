import { test, expect } from '../fixtures';
import { makeOrder } from '../data';
test('compose typed data and page object through fixture', async ({ checkout }) => {
  const order = makeOrder(2, 15);
  await checkout.open();
  await checkout.enter(order.quantity, order.price);
  await expect(checkout.total).toHaveText('30');
});
