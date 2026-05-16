import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test.describe('Login Feature', () => {

  test('valid login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await login.login(
      process.env.EMAIL!,
      process.env.PASSWORD!
    );

    await expect(page).toHaveURL(/account/);
  });

});