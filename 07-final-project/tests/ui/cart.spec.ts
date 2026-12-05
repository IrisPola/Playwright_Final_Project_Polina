import { expect, test } from '../../fixtures/test-fixtures';

test('C2 - changing quantity updates exact cart totals', async ({
  customerPage,
  customer,
  freshBook,
  cartApi,
  cartPage,
}) => {
  void customerPage;
  await cartApi.add(customer.token, freshBook.id, 1);
  await cartPage.open();
  await cartPage.setQuantity(freshBook.title, 2);

  await expect(cartPage.lineTotal(freshBook.title)).toHaveText('€36.00');
  await expect(cartPage.subtotal).toHaveText('€36.00');
  await expect(cartPage.shipping).toHaveText('€4.99');
  await expect(cartPage.total).toHaveText('€40.99');
});
