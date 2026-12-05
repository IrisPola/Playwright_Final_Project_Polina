import { Page } from '@playwright/test';
import { CreateBookInput } from '../api/books.api';

export class AdminPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/admin');
  }

  async addBook(book: CreateBookInput): Promise<void> {
    await this.page.getByLabel('Title').fill(book.title);
    await this.page.getByLabel('Author').fill(book.author);
    await this.page.getByLabel('Genre').selectOption(book.genre);
    await this.page.getByLabel('Price (€)').fill(String(book.price));
    await this.page.getByRole('spinbutton', { name: 'Stock', exact: true }).fill(String(book.stock));
    await this.page.getByLabel('Description').fill(book.description ?? '');
    await this.page.getByRole('button', { name: 'Add book' }).click();
  }

  accessDenied() {
    return this.page.getByTestId('access-denied');
  }

  message() {
    return this.page.getByRole('status');
  }
}
