import { test, expect } from '@fixtures/test-fixtures';
import { products } from '@data/products';

test.describe('Guest cart journey', () => {
  test('@smoke @regression should allow a guest to search and add a computer to the cart', async ({
    header,
    homePage,
    searchResultsPage,
    productDetailsPage,
    cartPage,
  }) => {
    const product = products.computers.buildYourOwnCheapComputer;

    await homePage.goto();
    await header.searchFor(product.name);

    await expect(searchResultsPage.pageTitle).toContainText('Search');
    await searchResultsPage.openProduct(product.name);

    await expect(productDetailsPage.productTitle).toHaveText(product.name);
    await productDetailsPage.addToCart();
    await expect(productDetailsPage.notificationBar).toContainText('The product has been added to your shopping cart');
    await expect(header.cartQuantityLabel).toContainText('(1)');

    await header.openCart();
    await expect(cartPage.pageTitle).toContainText('Shopping cart');
    await expect(cartPage.cartItem(product.name)).toBeVisible();
  });
});
