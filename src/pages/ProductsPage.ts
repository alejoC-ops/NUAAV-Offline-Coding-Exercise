import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async assertInventoryVisible() {
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }
}
