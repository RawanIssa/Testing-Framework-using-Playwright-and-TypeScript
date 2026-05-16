import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';

test.describe('Cart Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('add to cart', async ({ page }) => {

    const home = new HomePage(page);

    await home.addFirstProductToCart();
  });

  test('remove from cart', async ({ page }) => {

    const home = new HomePage(page);
    const cart = new CartPage(page);

    await home.addFirstProductToCart();

    await cart.openCart();

    await cart.removeItem();
  });

});