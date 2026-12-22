import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base-page';

export class DigitalDownloadsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly notificationBar: Locator;
  readonly productItems: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.page-title h1');
    this.notificationBar = page.locator('#bar-notification');
    this.productItems = page.locator('.product-item');
  }

  productItemByIndex(index: number): Locator {
    return this.productItems.nth(index - 1);
  }

  productItem(productName: string): Locator {
    return this.productItems.filter({
      has: this.page.getByRole('link', { name: productName, exact: true }),
    });
  }

  async getProductNameByIndex(index: number): Promise<string> {
    const name = await this.productItemByIndex(index)
      .locator('.product-title a')
      .innerText();

    return name.trim();
  }

  async addProductToCartByIndex(index: number): Promise<void> {
    await this.productItemByIndex(index)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productItem(productName)
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }
}
