export class YourInfoPage {
  constructor(page) {
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }
}
