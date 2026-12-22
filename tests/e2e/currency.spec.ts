import { test, expect } from '@fixtures/test-fixtures';
import { products } from '@data/products';

test.describe('Currency selector', () => {
  test('@regression should allow a guest to change the display currency', async ({
    header,
    homePage,
    searchResultsPage,
    productDetailsPage,
  }) => {
    const product = products.computers.buildYourOwnCheapComputer;

    await homePage.goto();
    await expect(header.currencySelector).toBeVisible();
    await expect(header.selectedCurrencyOption).toHaveText('US Dollar');

    await header.searchFor(product.name);
    await expect(searchResultsPage.pageTitle).toContainText('Search');
    await searchResultsPage.openProduct(product.name);

    await expect(productDetailsPage.productTitle).toHaveText(product.name);
    const usDollarPrice = await productDetailsPage.getDisplayedPrice();
    expect(usDollarPrice).not.toBe('');

    await header.changeCurrency('Euro');

    await expect(header.selectedCurrencyOption).toHaveText('Euro');
    await expect(productDetailsPage.productTitle).toHaveText(product.name);

    const euroPrice = await productDetailsPage.getDisplayedPrice();
    expect(euroPrice).not.toBe('');
    expect(euroPrice).not.toBe(usDollarPrice);
  });
});
