const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { LogoutPage } = require('./pages/logout.page.js');

test('Successful Logout', async ({ page }, testInfo) => {

  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page, loginPage);
  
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

    // ❗ FIXED — remove "this.page" and "this.inventoryURL"
    await page.waitForURL(loginPage.inventoryURL);

    await expect(loginPage.title).toHaveText('Products');
    await log('Title text validated as "Products"');
  });

  await test.step('Click logout from hamburger menu', async () => {
    await logoutPage.logout();
    await log('Logout executed');
  });

});