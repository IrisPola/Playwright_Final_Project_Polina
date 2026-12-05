import { Locator, Page } from '@playwright/test';
import { ShippingAddress } from '../api/types';

export class CheckoutPage {
  readonly subtotal: Locator;
  readonly discount: Locator;
  readonly shipping: Locator;
  readonly total: Locator;

  constructor(private readonly page: Page) {
    this.subtotal = page.getByTestId('subtotal');
    this.discount = page.getByTestId('discount');
    this.shipping = page.getByTestId('shipping');
    this.total = page.getByTestId('total');
  }

  async open(): Promise<void> {
    await this.page.goto('/checkout');
  }

  async applyPromo(code: string): Promise<void> {
    await this.page.getByLabel('Promo code').fill(code);
    await this.page.getByRole('button', { name: 'Apply' }).click();
  }

  async placeOrder(shipping: ShippingAddress): Promise<void> {
    await this.page.getByLabel('Full name').fill(shipping.fullName);
    await this.page.getByLabel('Address').fill(shipping.address);
    await this.page.getByLabel('City').fill(shipping.city);
    await this.page.getByLabel('Postcode').fill(shipping.postcode);
    await this.page.getByRole('button', { name: 'Place order' }).click();
  }

  message() {
    return this.page.getByRole('status');
  }
}
