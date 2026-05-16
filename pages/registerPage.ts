import { Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/auth/register');
  }

  async register(
    firstName: string,
    lastName: string,
    dob: string,
    country: string,
    postcode: string,
    houseNumber: string,
    street: string,
    city: string,
    state: string,
    phone: string,
    email: string,
    password: string
  ) {

    await this.page.fill('#first_name', firstName);

    await this.page.fill('#last_name', lastName);

    await this.page.fill('#dob', dob);

    await this.page.selectOption('#country', country);

    await this.page.fill('#postal_code', postcode);

    await this.page.fill('#street', street);

    await this.page.fill('#city', city);

    await this.page.fill('#state', state);

    await this.page.fill('#phone', phone);

    await this.page.fill('#email', email);

    await this.page.fill('#password', password);

    await this.page.click('button[type="submit"]');
  }
}