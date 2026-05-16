import { Page } from '@playwright/test';

export class HomePage {

  constructor(private page: Page) {}

  async addFirstProductToCart() {

    await this.page.locator('.card').first().click();

    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async sortAZ() {

    await this.page.selectOption('[data-test="sort"]', 'name,asc');
  }

  async sortPriceHighLow() {

    await this.page.selectOption('[data-test="sort"]', 'price,desc');
  }
}