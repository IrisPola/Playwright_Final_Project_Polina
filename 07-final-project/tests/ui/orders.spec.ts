import { expect, test } from '../../fixtures/test-fixtures';
import { shippingFactory } from '../../test-data/factories';

test('E2 - cancelling a placed order restores stock', async ({
  customerPage,
  customer,
  freshBook,
  cartApi,
  ordersApi,
  booksApi,
  ordersPage,
}) => {
  void customerPage;
  await cartApi.add(customer.token, freshBook.id, 3);
  const created = await ordersApi.create(customer.token, shippingFactory());
  expect(created.status).toBe(201);

  await ordersPage.openOrder(created.body.id);
  await ordersPage.cancelOrder();

  await expect(ordersPage.status).toHaveText('cancelled');
  await expect(ordersPage.status).not.toHaveText('placed');
  const stock = await booksApi.get(freshBook.id);
  expect(stock.status).toBe(200);
  expect(stock.body.stock).toBe(freshBook.stock);
});
