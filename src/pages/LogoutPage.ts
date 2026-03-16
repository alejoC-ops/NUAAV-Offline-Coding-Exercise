import { Page, expect } from '@playwright/test';

export class LogoutPage {
  constructor(private page: Page) {}

  async openMenu() {
    await this.page.click('#react-burger-menu-btn');
  }

  async logout() {
    await this.page.click('#logout_sidebar_link');
  }

  async assertLoggedOut() {
    await expect(this.page.locator('#login-button')).toBeVisible();
  }
}
