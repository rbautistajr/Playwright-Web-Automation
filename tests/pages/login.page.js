import { expect } from '@playwright/test';

export const USERNAME = 'standard_user';
export const PASSWORD = 'secret_sauce';
export const INVALID_USERNAME = 'invalid_user';
export const INVALID_PASSWORD = 'invalid_password';
export const EMPTY_USERNAME = '';
export const EMPTY_PASSWORD = '';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // URLs
    this.BASE_URL = 'https://www.saucedemo.com/';
    this.inventoryURL = `${this.BASE_URL}inventory.html`;

    // State
    this.loggedInUser = null;

    // Locators
    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.loginForm = page.getByRole('form', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');

    // After login
    this.productImage = page.locator('[data-test="item-4-img-link"]');
    this.title = page.locator('[data-test="title"]');
  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

  async goto() {
    await this.page.goto(this.BASE_URL);
    await this.log('Navigated to login page');
  }

  async loginValid(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);

    await Promise.all([
      this.loginButton.click(),
      this.page.waitForURL(this.inventoryURL)
    ]);

    this.loggedInUser = user;
    await this.log('Login successful');
  }

  async loginInvalid(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

<<<<<<< Updated upstream
async loginInvalidEmpty(user, pass) {
  await this.username.fill(user);
  await this.password.fill(pass);
  await this.loginButton.click();
}

async loginInvalidUser(user, pass) {
  await this.username.fill(user);
  await this.password.fill(pass);
  await this.loginButton.click();
}

async loginInvalidPassword(user, pass) {
  await this.username.fill(user);
  await this.password.fill(pass);
  await this.loginButton.click();``
}

async loginEmptyCRedentials(user, pass) {
  await this.username.fill(user);
  await this.password.fill(pass);
  await this.loginButton.click();
}
}
=======
  async loginInvalidUser(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  async loginInvalidPassword(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
>>>>>>> Stashed changes

  async loginEmptyCredentials(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}