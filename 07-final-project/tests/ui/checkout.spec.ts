import { expect, test } from '../../fixtures/test-fixtures';
import { shippingFactory } from '../../test-data/factories';

test('A5 - a logged-out customer cannot place an order', async ({
  browser,
  baseURL,
  customer,
  customerPage,
  header,
  ordersApi,
}) => {
  await header.logout();
  await expect(customerPage).toHaveURL(/\/login\?loggedOut=1$/);

  const rejectedOrder = await ordersApi.create(customer.token, shippingFactory());
  expect(rejectedOrder.status).toBe(401);
  expect(rejectedOrder.body).toMatchObject({ error: 'Authentication required' });

  const guestContext = await browser.newContext({ baseURL });
  const guestPage = await guestContext.newPage();
  await guestPage.goto('/checkout');
  await expect(guestPage).toHaveURL(/\/login\?returnTo=%2Fcheckout$/);
  await guestContext.close();
});

test('D1/D3 - checkout applies promo and confirms the exact order total', async ({
  customerPage,
  customer,
  freshBook,
  cartApi,
  checkoutPage,
  ordersPage,
}) => {
  void customerPage;
  await cartApi.add(customer.token, freshBook.id, 2);
  await checkoutPage.open();
  await checkoutPage.applyPromo('WELCOME10');

  await expect(checkoutPage.discount).toHaveText('-€3.60');
  await expect(checkoutPage.shipping).toHaveText('€4.99');
  await expect(checkoutPage.total).toHaveText('€37.39');

  await checkoutPage.placeOrder(shippingFactory());
  await expect(ordersPage.status).toHaveText('placed');
  await expect(ordersPage.total()).toHaveText('€37.39');
  await expect(ordersPage.item(freshBook.title)).toContainText('€18.00');
  await expect(ordersPage.item(freshBook.title)).toContainText('2');
});

test('D5 - checkout rejects missing or invalid shipping details', async ({
  customerPage,
  customer,
  freshBook,
  cartApi,
  checkoutPage,
}) => {
  void customerPage;
  await cartApi.add(customer.token, freshBook.id, 1);
  await checkoutPage.open();
  await checkoutPage.placeOrder(shippingFactory({ postcode: '12A4' }));

  await expect(checkoutPage.message()).toHaveText('Postcode must be exactly 4 digits');
});
