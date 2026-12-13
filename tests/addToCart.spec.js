const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { LogoutPage } = require('./pages/logout.page.js');
const { AddToCartPage } = require('./pages/addToCart.page.js');
const { RemoveToCartPage } = require('./pages/removeToCart.page.js');

test('Add single item to cart', async ({ page }, testInfo) => {
  test.setTimeout(120000); // 2 minutes
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page, loginPage);
  const addToCartPage = new AddToCartPage(page, loginPage);
  const removeToCartPage = new RemoveToCartPage(page);

  const log = async (message) => {
    console.log(`✔ ${message}`);
    await testInfo.attach(`LOG: ${message}`, {
      body: message,
      contentType: 'text/plain'
    });
  };

  await test.step('Navigate to login page', async () => {
    await loginPage.goto();
    await expect(page).toHaveURL(loginPage.BASE_URL);
    await log('Navigated to login page');
  });

  await test.step('Verify login form is visible', async () => {
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible');
  });

  await test.step('Verify login success', async () => {
    await loginPage.loginValid(USERNAME, PASSWORD);
    await expect(page).toHaveURL(loginPage.inventoryURL);
    await expect(loginPage.title).toHaveText('Products');
    await log('Title text validated as "Products"');
  });

  await test.step('Add backpack to cart', async () => {
    await expect(addToCartPage.addBackpackButton).toBeVisible();
    await addToCartPage.addBackpackToCart();
    await expect(addToCartPage.cartBadge).toHaveText('1');
    await log('Backpack added to cart');
  });

  await test.step('Click Shopping Cart', async () => {
    await expect(addToCartPage.shoppingCartLink).toBeVisible();
    await addToCartPage.gotoaddToCartPage();
    await expect(page).toHaveURL(addToCartPage.addToCartPageURL);
    await expect(loginPage.title).toHaveText('Your Cart');
    await expect(removeToCartPage.backpackInCart).toBeVisible();
    await log('Shopping cart contains the backpack');
  });

  await test.step('Click Continue Shopping', async () => {
    await expect(addToCartPage.continueShopping).toBeVisible();
    await log('Continue shopping button is visible');
    await addToCartPage.continueShopping.click();
    await expect(page).toHaveURL(loginPage.inventoryURL);
    await expect(loginPage.title).toHaveText('Products');
    await log('Continue shopping button clicked');
  });

  await test.step('Click logout from hamburger menu', async () => {
    await logoutPage.logout();
    await log('Logout executed');
  });
});