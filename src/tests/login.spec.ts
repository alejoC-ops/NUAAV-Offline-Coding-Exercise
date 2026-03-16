import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

const password = 'secret_sauce';

test.describe('Login tests', () => {
  test('standard_user should login successfully', async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    await login.goto();
    await login.login('standard_user', password);
    await products.assertInventoryVisible();
  });

  test('locked_out_user should show error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('locked_out_user', password);
    await login.assertLoginError();
  });

  test('problem_user should login but inventory visible', async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    await login.goto();
    await login.login('problem_user', password);
    await products.assertInventoryVisible();
  });

  test('performance_glitch_user should login with delay', async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    await login.goto();
    await login.login('performance_glitch_user', password);
    await products.assertInventoryVisible();
  });

  test('error_user should login but may fail checkout later', async ({ page }) => {
    const login = new LoginPage(page);
    const products = new ProductsPage(page);
    await login.goto();
    await login.login('error_user', password);
    await products.assertInventoryVisible();
  });
});
