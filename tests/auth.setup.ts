import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {

  await page.goto('/auth/login');

  await page.fill('#email', process.env.EMAIL!);
  await page.fill('#password', process.env.PASSWORD!);

  await page.click('input[value="Login"]');

  await page.context().storageState({
    path: 'playwright/.auth/user.json'
  });
});