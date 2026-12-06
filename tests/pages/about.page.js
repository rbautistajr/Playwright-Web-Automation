import { expect } from '@playwright/test';

export class AboutPage {
  constructor(page, loginPage) {
    this.page = page;
    this.loginPage = loginPage;


    //URLs
    this.aboutPageURL = 'https://saucelabs.com/';

    // Locators
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.aboutMenuOption = page.locator('[data-test="item-4-img-link"]');
    this.aboutButton = page.locator('[data-test="about-sidebar-link"]');
  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

   async gotoAboutPage() {
    await this.page.goto(this.aboutPageURL);
    await this.log('Navigated to About page');
  }


  
}
