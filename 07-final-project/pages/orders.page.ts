import { Locator, Page } from '@playwright/test';

export class OrdersPage {
  readonly status: Locator;

  constructor(private readonly page: Page) {
    this.status = page.getByTestId('order-status');
  }

  async openList(): Promise<void> {
    await this.page.goto('/orders');
  }

  async openOrder(id: number): Promise<void> {
    await this.page.goto(`/orders/${id}`);
  }

  async cancelOrder(): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.page.getByRole('button', { name: 'Cancel order' }).click();
  }

  total(): Locator {
    return this.page.getByTestId('total');
  }

  item(title: string): Locator {
    return this.page.getByTestId('order-item').filter({ hasText: title });
  }
}
