const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { AddToCartPage } = require('./pages/addToCart.page.js');
const { LogoutPage } = require('./pages/logout.page.js');
const { RemoveToCartPage } = require('./pages/removeToCart.page.js');
const { YourInfoPage } = require('./pages/yourInfo.page.js');

test('Checkout: Your Information and cancel', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const addToCartPage = new AddToCartPage(page, loginPage);
  const logoutPage = new LogoutPage(page, loginPage);
  const removeToCartPage = new RemoveToCartPage(page);
  const yourInfoPage = new YourInfoPage(page);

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

  await test.step('Click Checkout', async () => {
    await expect(yourInfoPage.checkoutButton).toBeVisible();
    await yourInfoPage.clickCheckout();
  });

  await test.step('Verify Checkout: Your Information page', async () => {
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(loginPage.title).toHaveText('Checkout: Your Information');
  });

  await test.step('Verify checkout information fields', async () => {
    await expect(yourInfoPage.firstName).toBeVisible();
    await expect(yourInfoPage.lastName).toBeVisible();
    await expect(yourInfoPage.postalCode).toBeVisible();
  });

  await test.step('Click Cancel and verify cart redirect', async () => {
    await expect(yourInfoPage.cancelButton).toBeVisible();
    await yourInfoPage.clickCancel();
    await expect(page).toHaveURL(addToCartPage.addToCartPageURL);
    await expect(loginPage.title).toHaveText('Your Cart');
    await expect(removeToCartPage.backpackInCart).toBeVisible();
    await expect(addToCartPage.cartBadge).toHaveText('1');
  });

  await test.step('Click hamburger menu and log out', async () => {
    await logoutPage.logout();
  });
});
