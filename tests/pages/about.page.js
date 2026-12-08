import { expect } from '@playwright/test';

export class AboutPage {
  constructor(page, loginPage) {
    this.page = page;
    this.loginPage = loginPage;


    //URLs
    this.aboutPageURL = 'https://saucelabs.com/';
    // Locators
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.aboutMenuOption = page.locator('[data-test="about-sidebar-link"]');
  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

  async gotoAboutPage() {
    await Promise.all([
      await this.page.goto(this.aboutPageURL, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      })
    ]);
    await this.log('Navigated to About page');
  }

}
