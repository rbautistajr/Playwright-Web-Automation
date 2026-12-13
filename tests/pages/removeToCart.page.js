export class RemoveToCartPage {
  constructor(page) {
    this.backpackInCart = page.getByText('Sauce Labs Backpack', { exact: true });
    this.removeBackpackButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
  }

  async removeBackpackFromCart() {
    await this.removeBackpackButton.click();
  }
}
