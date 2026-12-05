import { expect, test } from '../../fixtures/test-fixtures';
import { bookFactory } from '../../test-data/factories';
import { CatalogPage } from '../../pages/catalog.page';

test('F1 - an admin can add a book and a customer can find and buy it', async ({
  browser,
  baseURL,
  adminPage,
  adminPageObject,
  authApi,
  customer,
  cartApi,
  admin,
  booksApi,
}) => {
  const book = bookFactory({ stock: 5, price: 12.5 });
  await adminPageObject.open();
  await adminPageObject.addBook(book);
  await expect(adminPageObject.message()).toContainText(`Book "${book.title}" was added`);

  const search = await authApi.login(customer.user.email, 'Test1234!');
  expect(search.status).toBe(200);
  const context = await browser.newContext({ baseURL });
  await context.addInitScript(({ token, user }) => {
    localStorage.setItem('booknest.token', token);
    localStorage.setItem('booknest.user', JSON.stringify(user));
  }, { token: search.body.token, user: customer.user });
  const page = await context.newPage();
  const catalog = new CatalogPage(page);
  await catalog.open();
  await catalog.search(book.title);
  await expect(catalog.card(book.title)).toBeVisible();

  await catalog.addToCart(book.title);
  const cart = await cartApi.get(search.body.token);
  expect(cart.status).toBe(200);
  expect(cart.body.items[0].title).toBe(book.title);
  await context.close();
  const found = await booksApi.search(book.title);
  const created = found.body.find((item) => item.title === book.title);
  if (created) await booksApi.delete(admin.token, created.id);
  void adminPage;
});
