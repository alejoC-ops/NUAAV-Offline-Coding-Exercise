import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async startCheckout() {
    await this.page.click('[data-test="checkout"]');
  }

  async fillCustomerInfo(first: string, last: string, zip: string) {
    await this.page.fill('[data-test="firstName"]', first);
    await this.page.fill('[data-test="lastName"]', last);
    await this.page.fill('[data-test="postalCode"]', zip);
    await this.page.click('[data-test="continue"]');
  }

  async reviewOrderSummary() {
    // Explicitly wait for the summary page
    const summaryContainer = this.page.locator('.summary_info');
    await expect(summaryContainer).toBeVisible({ timeout: 10000 });
  }

  async finishCheckout() {
    const finishButton = this.page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible({ timeout: 10000 });
    await finishButton.click();
  }

  async assertConfirmation() {
    const confirmationHeader = this.page.locator('.complete-header');
    await expect(confirmationHeader).toBeVisible({ timeout: 10000 });
    await expect(confirmationHeader).toContainText('Thank you');
  }

  async assertCheckoutError() {
    // Defensive: check for error banner OR missing confirmation
    const errorMessage = this.page.locator('[data-test="error"]');
    if (await errorMessage.isVisible({ timeout: 5000 })) {
      await expect(errorMessage).toBeVisible();
    } else {
      await expect(this.page.locator('.complete-header')).not.toBeVisible();
    }
  }
}
