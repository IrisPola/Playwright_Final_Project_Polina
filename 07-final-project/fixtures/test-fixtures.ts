import { APIRequestContext, Page, test as base } from '@playwright/test';
import { AuthApi } from '../api/auth.api';
import { BooksApi, CreateBookInput } from '../api/books.api';
import { CartApi } from '../api/cart.api';
import { OrdersApi } from '../api/orders.api';
import { Book, User } from '../api/types';
import { HeaderComponent } from '../pages/header.component';
import { RegisterPage } from '../pages/register.page';
import { LoginPage } from '../pages/login.page';
import { CatalogPage } from '../pages/catalog.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { OrdersPage } from '../pages/orders.page';
import { AdminPage } from '../pages/admin.page';
import { bookFactory, customerFactory } from '../test-data/factories';

export interface TestFixtures {
  authApi: AuthApi;
  booksApi: BooksApi;
  cartApi: CartApi;
  ordersApi: OrdersApi;
  customer: { token: string; user: User };
  admin: { token: string; user: User };
  freshBook: Book;
  customerPage: Page;
  adminPage: Page;
  header: HeaderComponent;
  registerPage: RegisterPage;
  loginPage: LoginPage;
  catalogPage: CatalogPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  ordersPage: OrdersPage;
  adminPageObject: AdminPage;
}

async function login(
  authApi: AuthApi,
  email: string,
  password: string,
): Promise<{ token: string; user: User }> {
  const result = await authApi.login(email, password);
  if (result.status !== 200) throw new Error(`Login failed: ${JSON.stringify(result.body)}`);
  return { token: result.body.token, user: result.body.user };
}

async function attachSession(page: Page, session: { token: string; user: User }): Promise<void> {
  await page.addInitScript(({ token, user }) => {
    localStorage.setItem('booknest.token', token);
    localStorage.setItem('booknest.user', JSON.stringify(user));
  }, session);
  await page.goto('/');
}

export const test = base.extend<TestFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },
  booksApi: async ({ request }, use) => {
    await use(new BooksApi(request));
  },
  cartApi: async ({ request }, use) => {
    await use(new CartApi(request));
  },
  ordersApi: async ({ request }, use) => {
    await use(new OrdersApi(request));
  },
  customer: async ({ authApi }, use) => {
    const data = customerFactory();
    const registered = await authApi.register(data.name, data.email, data.password);
    if (registered.status !== 201) throw new Error(`Customer setup failed: ${JSON.stringify(registered.body)}`);
    const session = await login(authApi, data.email, data.password);
    await use(session);
    await authApi.logout(session.token);
  },
  admin: async ({ authApi }, use) => {
    await use(await login(authApi, 'admin@booknest.test', 'Admin123!'));
  },
  freshBook: async ({ admin, booksApi }, use) => {
    const input: CreateBookInput = bookFactory();
    const created = await booksApi.create(admin.token, input);
    if (created.status !== 201) throw new Error(`Book setup failed: ${JSON.stringify(created.body)}`);
    await use(created.body);
    await booksApi.delete(admin.token, created.body.id);
  },
  customerPage: async ({ page, customer }, use) => {
    await attachSession(page, customer);
    await use(page);
  },
  adminPage: async ({ page, admin }, use) => {
    await attachSession(page, admin);
    await use(page);
  },
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  catalogPage: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  ordersPage: async ({ page }, use) => {
    await use(new OrdersPage(page));
  },
  adminPageObject: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
});

export { expect } from '@playwright/test';
