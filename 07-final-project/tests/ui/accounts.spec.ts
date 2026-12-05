import { expect, test } from '../../fixtures/test-fixtures';
import { customerFactory } from '../../test-data/factories';

test('A1 - a new customer can register and log in', async ({ page, registerPage, loginPage, header }) => {
  const customer = customerFactory();

  await registerPage.open();
  await registerPage.register(customer.name, customer.email, customer.password);
  await expect(page).toHaveURL(/\/login\?registered=1$/);

  await loginPage.login(customer.email, customer.password);
  await expect(page).toHaveURL(/\/\?(?:.*&)?search=&genre=&sort=title$/);
  await expect(header.currentUser).toHaveText(`Hello, ${customer.name}`);
});

test('A5 - a customer can log out and is redirected from the cart', async ({
  browser,
  baseURL,
  customerPage,
  customer,
  authApi,
  header,
  loginPage,
}) => {
  await header.logout();

  await expect(customerPage).toHaveURL(/\/login\?loggedOut=1$/);
  await expect(loginPage.message()).toHaveText('You have been logged out');

  const revokedSession = await authApi.me(customer.token);
  expect(revokedSession.status).toBe(401);

  const guestContext = await browser.newContext({ baseURL });
  const guestPage = await guestContext.newPage();
  await guestPage.goto('/cart');
  await expect(guestPage).toHaveURL(/\/login\?returnTo=%2Fcart$/);
  await guestContext.close();
});
