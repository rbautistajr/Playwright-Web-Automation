const { test, expect } = require('@playwright/test');
const { LoginPage, USERNAME, PASSWORD } = require('./pages/login.page.js');
const { AddToCartPage } = require('./pages/addToCart.page.js');
const { LogoutPage } = require('./pages/logout.page.js');
const { RemoveToCartPage } = require('./pages/removeToCart.page.js');
const { YourInfoFormValidationPage } = require('./pages/yourInfoFormValidation.page.js');

test('Validate required checkout information fields', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
  const addToCartPage = new AddToCartPage(page, loginPage);
  const logoutPage = new LogoutPage(page, loginPage);
  const removeToCartPage = new RemoveToCartPage(page);
  const yourInfoPage = new YourInfoFormValidationPage(page);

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

  await test.step('Click Checkout', async () => {
    await expect(yourInfoPage.checkoutButton).toBeVisible();
    await yourInfoPage.clickCheckout();
    await log('Checkout button clicked');
  });

  await test.step('Verify Checkout: Your Information page', async () => {
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(loginPage.title).toHaveText('Checkout: Your Information');
    await log('Checkout: Your Information page is visible');
  });

  await test.step('Verify checkout information fields', async () => {
    await expect(yourInfoPage.firstName).toBeVisible();
    await expect(yourInfoPage.lastName).toBeVisible();
    await expect(yourInfoPage.postalCode).toBeVisible();
    await log('Checkout information fields are visible');
  });

  await test.step('Validate required First Name', async () => {
    await yourInfoPage.fillInformation('', 'Smith', '12345');
    await yourInfoPage.continueCheckout();
    await expect(loginPage.errorMessage).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(loginPage.title).toHaveText('Checkout: Your Information');
    await log('Empty first name was rejected');
  });

  await test.step('Validate required Last Name', async () => {
    await yourInfoPage.fillInformation('Ava', '', '12345');
    await yourInfoPage.continueCheckout();
    await expect(loginPage.errorMessage).toHaveText('Error: Last Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(loginPage.title).toHaveText('Checkout: Your Information');
    await log('Empty last name was rejected');
  });

  await test.step('Validate required ZIP/Postal Code', async () => {
    await yourInfoPage.fillInformation('Ava', 'Smith', '');
    await yourInfoPage.continueCheckout();
    await expect(loginPage.errorMessage).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(loginPage.title).toHaveText('Checkout: Your Information');
    await log('Empty ZIP/Postal Code was rejected');
  });

  await test.step('Click Cancel and verify cart redirect', async () => {
    await expect(yourInfoPage.cancelButton).toBeVisible();
    await yourInfoPage.clickCancel();
    await expect(page).toHaveURL(addToCartPage.addToCartPageURL);
    await expect(loginPage.title).toHaveText('Your Cart');
    await expect(removeToCartPage.backpackInCart).toBeVisible();
    await expect(addToCartPage.cartBadge).toHaveText('1');
    await log('Cancel returned to the cart with the backpack');
  });

  await test.step('Click hamburger menu and log out', async () => {
    await logoutPage.logout();
    await log('Logout executed');
  });
});
