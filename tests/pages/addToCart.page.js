import { expect } from '@playwright/test';

export class AddToCartPage {
  constructor(page, loginPage) {
    this.page = page;
    this.loginPage = loginPage;

    // URL's
    this.addToCartPageURL = 'https://www.saucedemo.com/cart.html';

    // Locators
    this.itemBackPack = page.locator('[data-test="item-4-title-link"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.continuShopping = page.locator('[data-test="continue-shopping"]');
    this.cartQty = page.locator('[data-test="item-quantity"]');
    this.itemPrice = page.locator('[data-test="inventory-item-price"]');

  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

  async gotoaddToCartPage() {
    await this.page.goto(this.addToCartPageURL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await this.log('Navigated to Add to cart page');

  }

}
