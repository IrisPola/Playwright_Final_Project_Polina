import { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly currentUser: Locator;
  readonly cartCount: Locator;

  constructor(private readonly page: Page) {
    this.currentUser = page.getByTestId('current-user');
    this.cartCount = page.getByTestId('cart-count');
  }

  async openCatalog(): Promise<void> {
    await this.page.getByRole('link', { name: 'Catalog' }).click();
  }

  async openCart(): Promise<void> {
    await this.page.getByRole('link', { name: 'Cart' }).click();
  }

  async openOrders(): Promise<void> {
    await this.page.getByRole('link', { name: 'My orders' }).click();
  }

  async logout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Log out' }).click();
  }
}
