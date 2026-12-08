const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { LogoutPage } = require('./pages/logout.page.js');
const { AboutPage } = require('./pages/about.page.js');
const { AddToCartPage } = require('./pages/addToCart.page.js');

test('Add single item to cart', async ({ page }, testInfo) => {

  test.setTimeout(120000); // 2 minutes

  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page, loginPage);
  const aboutPage = new AboutPage(page, loginPage);
  const addToCartPage = new AddToCartPage(page, loginPage);

  const log = async (message) => {
    console.log(`✔ ${message}`);
    await testInfo.attach(`LOG: ${message}`, {
      body: message,
      contentType: 'text/plain'
    });
  };

  await test.step('Navigate to login page', async () => {
    await loginPage.goto();
    await log('Navigated to login page');
  });

  await test.step('Verify login form is visible', async () => {
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible');
  });

  await test.step('Verify login success', async () => {
    await loginPage.loginValid(USERNAME, PASSWORD);
    await page.waitForURL(loginPage.inventoryURL);
    await expect(loginPage.title).toHaveText('Products');
    await log('Title text validated as "Products"');
  });

  await test.step('Click backpack item', async () => {
    await expect(addToCartPage.itemBackPack).toBeVisible();
    await addToCartPage.itemBackPack.click();
    await log('Backpack item clicked');
  });


  await test.step('Click Shopping Cart', async () => {
    await expect(addToCartPage.shoppingCartLink).toBeVisible()
    await addToCartPage.shoppingCartLink.click();
    await log('Shopping cart link clicked');
    await addToCartPage.gotoaddToCartPage();
    //await expect(addToCartPage.cartQty).toBeVisible();
    //await expect(addToCartPage.cartQty).toHaveText('1');
    //await expect(addToCartPage.itemPrice).toBeVisible();
    // await expect(addToCartPage.cartQty).toHaveText('$29.99');
  });

  await test.step('Click Continue Shopping', async () => {
    await expect(addToCartPage.continueShopping).toBeVisible();
    await log('Continue shopping button is visible');
    await addToCartPage.continueShopping.click();
    await log('Continue shopping button clicked');
    await addToCartPage.goBackToInventoryFromAddToCartPage();
  });

  await test.step('Click logout from hamburger menu', async () => {
    await logoutPage.logout();
    await log('Logout executed');
  });
});