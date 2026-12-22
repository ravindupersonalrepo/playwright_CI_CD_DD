import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/base-page';

export class CartPage extends BasePage {
  readonly pageTitle: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.page-title h1');
    this.continueShoppingButton = page.locator('input[name="continueshopping"]');
  }

  cartItem(productName: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(productName, 'i') });
  }

  removeFromCartCheckbox(productName: string): Locator {
    return this.cartItem(productName).locator(
      'td.remove-from-cart input[type="checkbox"]',
    );
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
