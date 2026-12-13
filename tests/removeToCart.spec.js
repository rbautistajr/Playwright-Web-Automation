const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { RemoveToCartPage } = require('./pages/removeToCart.page.js');

test('Remove an item from the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const removeToCartPage = new RemoveToCartPage(page);

  await loginPage.goto();
  await loginPage.loginValid(USERNAME, PASSWORD);
  await expect(loginPage.title).toHaveText('Products');

  await removeToCartPage.addBackpackToCart();
  await expect(removeToCartPage.cartBadge).toHaveText('1');

  await removeToCartPage.openCart();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(removeToCartPage.backpackInCart).toBeVisible();

  await removeToCartPage.removeBackpackFromCart();

  await expect(removeToCartPage.backpackInCart).toHaveCount(0);
  await expect(removeToCartPage.cartBadge).toBeHidden();
});
