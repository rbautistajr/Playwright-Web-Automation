const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { LogoutPage } = require('./pages/logout.page.js');
const { AboutPage } = require('./pages/about.page.js');
const { AddToCartPage } = require('./pages/about.page.js');

test('Select About from menu', async ({ page }, testInfo) => {

  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page, loginPage);
  const aboutPage = new AboutPage(page);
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

  await test.step('Click hamburger menu', async () => {
  await expect(aboutPage.menuButton).toBeVisible();
  await aboutPage.menuButton.click();
  await log('Hamburger menu opened');
});

  await test.step('Click About option from menu', async () => {
    await expect(aboutPage.aboutMenuOption).toBeVisible();
    await log('About option is visible');
    await log('About option clicked');
    await aboutPage.aboutButton.click();
    await log('About option clicked');
    await aboutPage.gotoAboutPage();
    await log('About page URL validated as ' + aboutPage.aboutPageURL);  
  });

  await test.step('Click Back Button from Browser', async () => {
    await page.goBack();;
    await expect(page).toHaveURL(loginPage.inventoryURL);
    await log('Back button on Browser clicked and navigated back to Inventory page');
    });

await test.step('Click logout from hamburger menu', async () => {
    await logoutPage.logout();
    await log('Logout executed');
  });

});