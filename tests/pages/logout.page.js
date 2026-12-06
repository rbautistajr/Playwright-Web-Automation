import { expect } from '@playwright/test';

export class LogoutPage {
  constructor(page, loginPage) {
    this.page = page;
    this.loginPage = loginPage;

    // Locators
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutButton = page.locator('#logout_sidebar_link');
    this.loginForm = page.getByRole('form', { name: 'Login' });
    this.loginFormHeader = page.getByText('Swag Labs');
  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

  async logout() {
    await this.log(`Logging out user: ${this.loginPage.loggedInUser}`);

    // Open menu
    await expect(this.menuButton).toBeVisible();
    await this.menuButton.click();
    await this.log('Hamburger menu opened');

    // Click logout
    await expect(this.logoutButton).toBeVisible();
    await this.log('Logout button is visible');
    await this.logoutButton.click();
    await this.log('Logout button clicked');

    // Wait for redirect
    await this.page.waitForURL(this.loginPage.BASE_URL);
    await this.log('Returned to login page');

    // Validate login page elements
    await expect(this.loginForm).toBeVisible();
    await this.log('Login form is visible after logout');

    await expect(this.loginFormHeader).toBeVisible();
    await this.log('Login form header is visible after logout');
  }
}
