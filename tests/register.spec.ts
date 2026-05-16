import { test } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import { user } from '../utils/testData';

test.describe('Register Feature', () => {

  test('register new user', async ({ page }) => {

    const register = new RegisterPage(page);

    await register.goto();

    await register.register(
      user.firstName,
      user.lastName,
      user.dob,
      user.country,
      user.postcode,
      user.houseNumber,
      user.street,
      user.city,
      user.state,
      user.phone,
      user.email,
      user.password
    );

  });

});