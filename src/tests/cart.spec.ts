import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

const password = 'secret_sauce';
const users = [
  'standard_user',
  'locked_out_user',
  'problem_user',
  'performance_glitch_user',
  'error_user'
];

for (const user of users) {
  test(`${user} cart flow`, async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    await login.goto();
    await login.login(user, password);

    if (user === 'locked_out_user') {
      await login.assertLoginError();
    } else {
      await products.assertInventoryVisible();
      await cart.addItemByName('Sauce Labs Backpack');
      await cart.openCart();
      await cart.assertItemInCart('Sauce Labs Backpack');
    }
  });
}
