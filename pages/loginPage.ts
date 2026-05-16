import { Page } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/auth/login');
  }

  async login(email: string, password: string) {

    await this.page.fill('#email', email);

    await this.page.fill('#password', password);

    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}