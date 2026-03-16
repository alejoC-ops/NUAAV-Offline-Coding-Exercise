import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }

  async addItemByName(itemName: string) {
    // Normalize item name to match SauceDemo's data-test attributes
    const normalized = itemName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/™|®/g, ''); // strip special chars if present

    const addButton = this.page.locator(`button[data-test="add-to-cart-${normalized}"]`);
    await expect(addButton).toBeVisible({ timeout: 5000 });
    await addButton.click();
  }

  async removeItemByName(itemName: string) {
    const normalized = itemName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/™|®/g, '');

    const removeButton = this.page.locator(`button[data-test="remove-${normalized}"]`);
    await expect(removeButton).toBeVisible({ timeout: 5000 });
    await removeButton.click();
  }

  async assertItemInCart(itemName: string) {
    await expect(this.page.locator('.cart_item').filter({ hasText: itemName })).toBeVisible();
  }
}
