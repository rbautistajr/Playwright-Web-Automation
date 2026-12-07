import { expect } from '@playwright/test';

export class AddToCartPage {
  constructor(page, loginPage) {
    this.page = page;
    this.loginPage = loginPage;

    // Locators
    this.itemBackPack = page.locator('[data-test="item-4-title-link"]');
    //await expect(page.locator('[data-test="back-to-products"]'));
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.continuShopping = page.locator('[data-test="continue-shopping"]');
    //await expect(page.locator('[data-test="item-0-img-link"]'));

  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

}
