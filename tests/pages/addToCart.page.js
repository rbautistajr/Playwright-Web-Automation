export class AddToCartPage {
  constructor(page, loginPage) {
    this.page = page;
    this.loginPage = loginPage;
    // URL's
    this.addToCartPageURL = 'https://www.saucedemo.com/cart.html';
    // Reuse the inverntory URL from LoginPage
    this.inventoryURL = loginPage.inventoryURL;
    // Locators
    this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    //this.cartQty = page.locator('[data-test="item-quantity"]');
    //this.itemPrice = page.locator('[data-test="inventory-item-price"]');
  }

  async log(message) {
    console.log(`✔ ${message}`);
  }

  async gotoaddToCartPage() {
    await this.shoppingCartLink.click();
    await this.log('Navigated to Add to cart page');
  }

  async addBackpackToCart() {
    await this.addBackpackButton.click();
  }
}
