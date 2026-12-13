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

  await test.step('Navigate to login and verify login form', async () => {
    await loginPage.goto();
    await expect(page).toHaveURL(loginPage.BASE_URL);
    await expect(loginPage.loginForm).toBeVisible();
  });

  await test.step('Log in and verify Products page', async () => {
    await loginPage.loginValid(USERNAME, PASSWORD);
    await expect(page).toHaveURL(loginPage.inventoryURL);
    await expect(loginPage.title).toHaveText('Products');
  });

  await test.step('Add backpack to cart', async () => {
    await expect(addToCartPage.addBackpackButton).toBeVisible();
    await addToCartPage.addBackpackToCart();
    await expect(addToCartPage.cartBadge).toHaveText('1');
  });

  await test.step('Open cart and verify item', async () => {
    await addToCartPage.gotoaddToCartPage();
    await expect(page).toHaveURL(addToCartPage.addToCartPageURL);
    await expect(loginPage.title).toHaveText('Your Cart');
    await expect(removeToCartPage.backpackInCart).toBeVisible();
  });

  await test.step('Remove backpack from cart', async () => {
    await removeToCartPage.removeBackpackFromCart();
    await expect(removeToCartPage.backpackInCart).toHaveCount(0);
    await expect(addToCartPage.cartBadge).toBeHidden();
  });

  await test.step('Click Continue Shopping', async () => {
    await expect(addToCartPage.continueShopping).toBeVisible();
    await addToCartPage.continueShopping.click();
    await expect(page).toHaveURL(loginPage.inventoryURL);
    await expect(loginPage.title).toHaveText('Products');
  });

  await test.step('Click logout from hamburger menu', async () => {
    await logoutPage.logout();
  });
});
