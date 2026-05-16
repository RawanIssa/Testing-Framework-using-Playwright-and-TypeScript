import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test.describe('Sort Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('sort A-Z', async ({ page }) => {

    const home = new HomePage(page);

    await home.sortAZ();
  });

  test('sort price high to low', async ({ page }) => {

    const home = new HomePage(page);

    await home.sortPriceHighLow();
  });

});