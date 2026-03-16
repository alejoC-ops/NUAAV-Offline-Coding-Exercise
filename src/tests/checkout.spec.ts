import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const password = 'secret_sauce';
const users = [
  'standard_user',
  'locked_out_user',
  'problem_user',
  'performance_glitch_user',
  'error_user'
];

for (const user of users) {
  test(`${user} checkout flow`, async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login(user, password);

    if (user === 'locked_out_user') {
      await login.assertLoginError();
      return;
    }

    await products.assertInventoryVisible();
    await cart.addItemByName('Sauce Labs Bike Light');
    await cart.openCart();
    await cart.assertItemInCart('Sauce Labs Bike Light');

    await checkout.startCheckout();

    if (user === 'problem_user') {
      // Trigger the "Last Name is required" error
      await page.fill('[data-test="firstName"]', 'Alejandro');
      await page.fill('[data-test="postalCode"]', '110111');
      await page.click('[data-test="continue"]');
      await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
    } else if (user === 'error_user') {
      // Negative test: Finish button won’t complete checkout
      await checkout.fillCustomerInfo('Alejandro', 'Test', '110111');
      await page.click('[data-test="finish"]');
      await expect(page.locator('.complete-header')).not.toBeVisible();
    } else {
      await checkout.fillCustomerInfo('Alejandro', 'Test', '110111');
      await page.click('[data-test="finish"]');
      await expect(page.locator('.complete-header')).toContainText('Thank you');
    }
  });
}
