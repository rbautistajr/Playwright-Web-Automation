const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { AddToCartPage } = require('./pages/addToCart.page.js');
const { LogoutPage } = require('./pages/logout.page.js');
const { RemoveToCartPage } = require('./pages/removeToCart.page.js');

test('Remove an item from the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const addToCartPage = new AddToCartPage(page, loginPage);
  const logoutPage = new LogoutPage(page, loginPage);
  const removeToCartPage = new RemoveToCartPage(page);

  await loginPage.goto();
  await loginPage.loginValid(USERNAME, PASSWORD);
  await expect(loginPage.title).toHaveText('Products');

  await removeToCartPage.addBackpackToCart();
  await expect(removeToCartPage.cartBadge).toHaveText('1');

  await addToCartPage.gotoaddToCartPage();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(removeToCartPage.backpackInCart).toBeVisible();

  await removeToCartPage.removeBackpackFromCart();

  await expect(removeToCartPage.backpackInCart).toHaveCount(0);
  await expect(removeToCartPage.cartBadge).toBeHidden();

  await test.step('Click Continue Shopping', async () => {
    await expect(addToCartPage.continueShopping).toBeVisible();
    await addToCartPage.continueShopping.click();
    await addToCartPage.goBackToInventoryFromAddToCartPage();
  });

  await test.step('Click logout from hamburger menu', async () => {
    await logoutPage.logout();
  });
});
