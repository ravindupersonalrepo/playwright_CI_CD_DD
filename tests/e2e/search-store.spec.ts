import { test, expect } from '@fixtures/test-fixtures';
import { products } from '@data/products';
import { environment } from '@utils/env';
import { createRandomUser } from '@utils/data-factory';

test.describe('Search store journey', () => {
  test.skip(
    !environment.runMutatingTests,
    'This scenario creates a new customer account and adds a product to cart. Set RUN_MUTATING_TESTS=true to enable it.',
  );

  test('@regression @mutating should register, search for Black & White Diamond Heart', async ({
    homePage,
    registerPage,
    header,
    searchResultsPage,
    productDetailsPage,
  }) => {
    const user = createRandomUser();
    const productName = products.search.blackAndWhiteDiamondHeart.name;

    await registerPage.goto();
    await registerPage.register(user);

    await expect(registerPage.registrationResult).toHaveText('Your registration completed');
    await registerPage.continueAfterRegistration();

    await homePage.goto();
    await expect(header.searchInput).toBeVisible();
    await expect(searchResultsPage.searchButton).toBeVisible();

    await header.searchFor(productName);

    await expect(searchResultsPage.pageTitle).toContainText('Search');
    await expect(searchResultsPage.productItem(productName)).toBeVisible();
    await expect(searchResultsPage.productLink(productName)).toBeVisible();
    await searchResultsPage.addProductToCart(productName);

    await expect(productDetailsPage.notificationBar).toContainText('The product has been added to your shopping cart');
    await expect(header.cartQuantityLabel).toContainText('(1)');
  });

  test('@regression @mutating should register, search for Blue and green Sneaker', async ({
    homePage,
    registerPage,
    header,
    searchResultsPage,
    productDetailsPage,
  }) => {
    const user = createRandomUser();
    const productName = products.search.blueAndGreenSneaker.name;

    await registerPage.goto();
    await registerPage.register(user);

    await expect(registerPage.registrationResult).toHaveText('Your registration completed');
    await registerPage.continueAfterRegistration();

    await homePage.goto();
    await expect(header.searchInput).toBeVisible();
    await expect(searchResultsPage.searchButton).toBeVisible();

    await header.searchFor(productName);

    await expect(searchResultsPage.pageTitle).toContainText('Search');
    await expect(searchResultsPage.productItem(productName)).toBeVisible();
    await expect(searchResultsPage.productLink(productName)).toBeVisible();
    await searchResultsPage.addProductToCart(productName);

    await expect(productDetailsPage.notificationBar).toContainText('The product has been added to your shopping cart');
    await expect(header.cartQuantityLabel).toContainText('(1)');
  });
});
