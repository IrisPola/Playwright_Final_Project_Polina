import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly subtotal: Locator;
  readonly shipping: Locator;
  readonly total: Locator;
  readonly emptyCart: Locator;

  constructor(private readonly page: Page) {
    this.subtotal = page.getByTestId('subtotal');
    this.shipping = page.getByTestId('shipping');
    this.total = page.getByTestId('total');
    this.emptyCart = page.getByTestId('empty-cart');
  }

  async open(): Promise<void> {
    await this.page.goto('/cart');
  }

  async setQuantity(title: string, quantity: number): Promise<void> {
    const input = this.page.getByLabel(`Quantity for ${title}`);
    await input.fill(String(quantity));
    await input.press('Tab');
  }

  lineTotal(title: string): Locator {
    return this.page.locator('[data-testid="cart-row"]').filter({ hasText: title }).getByTestId('line-total');
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Proceed to checkout' }).click();
  }
}
