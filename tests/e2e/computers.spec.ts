import { test, expect } from '@fixtures/test-fixtures';
import { environment } from '@utils/env';
import { products } from '@data/products';
import { createRandomUser } from '@utils/data-factory';

test.describe('Computers accessories cart journey', () => {
  test.skip(
    !environment.runMutatingTests,
    'This scenario creates test data on the target site. Set RUN_MUTATING_TESTS=true to enable it.',
  );

  test('@regression @mutating should allow a registered customer to add TCP Coaching day from Accessories', async ({
    homePage,
    registerPage,
    header,
    accessoriesPage,
    cartPage,
  }) => {
    const user = createRandomUser();
    const product = products.computers.accessories.tcpCoachingDay;

    await registerPage.goto();
    await registerPage.register(user);

    await expect(registerPage.registrationResult).toHaveText('Your registration completed');
    await registerPage.continueAfterRegistration();
    await expect(header.accountLink).toHaveText(user.email);

    await homePage.goto();
    await homePage.hoverCategory('Computers');
    await homePage.openSubcategory('Accessories');

    await expect(accessoriesPage.pageTitle).toContainText('Accessories');
    await accessoriesPage.addProductToCart(product.name);
    await expect(accessoriesPage.notificationBar).toContainText('The product has been added to your shopping cart');
    await accessoriesPage.openShoppingCartFromNotification();

    await expect(cartPage.pageTitle).toContainText('Shopping cart');
    await expect(cartPage.cartItem(product.name)).toBeVisible();
  });
});
