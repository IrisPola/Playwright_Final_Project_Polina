import { Locator, Page } from '@playwright/test';

export class CatalogPage {
  readonly resultsCount: Locator;

  constructor(private readonly page: Page) {
    this.resultsCount = page.getByTestId('results-count');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async search(text: string): Promise<void> {
    await this.page.getByLabel('Search').fill(text);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  async filterByGenre(genre: string): Promise<void> {
    await this.page.getByLabel('Genre').selectOption(genre);
  }

  async sortBy(value: 'title' | 'price-asc' | 'price-desc' | 'rating'): Promise<void> {
    await this.page.getByLabel('Sort by').selectOption(value);
  }

  bookTitles(): Locator {
    return this.page.locator('[data-testid="book-card"] h2 a');
  }

  bookPrices(): Locator {
    return this.page.locator('[data-testid="book-card"] [data-testid="book-price"]');
  }

  card(title: string): Locator {
    return this.page.locator('[data-testid="book-card"]').filter({ hasText: title });
  }

  outOfStockCard(title: string): Locator {
    return this.card(title).filter({ hasText: 'Out of stock' });
  }

  outOfStockAddButton(title: string): Locator {
    return this.outOfStockCard(title).getByRole('button', { name: 'Add to cart', exact: true });
  }

  async addToCart(title: string): Promise<void> {
    await this.page.getByRole('button', { name: `Add ${title} to cart` }).click();
  }
}
