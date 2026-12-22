import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base-page';

export class WishlistPage extends BasePage {
  readonly pageTitle: Locator;
  readonly productCells: Locator;

  constructor(page: Page) {
    super(page);

    this.pageTitle = page.locator('.page-title h1');
    this.productCells = page.locator('td.product');
  }

  productInWishlist(productName: string): Locator {
    return this.productCells.filter({ hasText: productName });
  }

}
