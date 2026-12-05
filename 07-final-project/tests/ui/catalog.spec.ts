import { expect, test } from '../../fixtures/test-fixtures';

test('B1 - catalog search returns only the matching fresh book', async ({
  customerPage,
  freshBook,
  catalogPage,
  header,
}) => {
  await catalogPage.open();
  await catalogPage.search(freshBook.title);

  await expect(catalogPage.resultsCount).toHaveText('1 book found');
  await expect(catalogPage.card(freshBook.title)).toBeVisible();
  await expect(catalogPage.card(freshBook.title)).toContainText(freshBook.author);
  await expect(header.cartCount).toHaveText('0');
  void customerPage;
});

test('B2 - filtering by genre shows only books in that genre', async ({ catalogPage }) => {
  await catalogPage.open();
  await catalogPage.filterByGenre('Fantasy');

  await expect(catalogPage.resultsCount).toHaveText('2 books found');
  await expect(catalogPage.bookTitles()).toHaveText([
    'Dragons of the North',
    'The Glass Crown',
  ]);
});

test('B3 - sorting by price orders filtered books from low to high', async ({ catalogPage }) => {
  await catalogPage.open();
  await catalogPage.filterByGenre('Fantasy');
  await catalogPage.sortBy('price-asc');

  await expect(catalogPage.bookTitles()).toHaveText([
    'The Glass Crown',
    'Dragons of the North',
  ]);
  await expect(catalogPage.bookPrices()).toHaveText(['€16.49', '€18.00']);
});

test('B6 - an out-of-stock book is clearly marked and cannot be added', async ({
  customerPage,
  catalogPage,
}) => {
  await catalogPage.open();
  await catalogPage.search('Midnight Library Cats');

  await expect(catalogPage.outOfStockCard('Midnight Library Cats')).toBeVisible();
  await expect(catalogPage.outOfStockCard('Midnight Library Cats')).toContainText('Out of stock');
  await expect(catalogPage.outOfStockAddButton('Midnight Library Cats')).toBeDisabled();
  await expect(catalogPage.resultsCount).toHaveText('1 book found');
  void customerPage;
});
