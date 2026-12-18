const { test, expect } = require('@playwright/test');
const {
  LoginPage,
  USERNAME,
  PASSWORD,
  INVALID_USERNAME,
  INVALID_PASSWORD,
  EMPTY_USERNAME,
  EMPTY_PASSWORD
} = require('./pages/login.page.js');

test('Successful Login', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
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
  return; // optional explicit end
});

test('Unsuccessful Login, Invalid Username and Password', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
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
  });

  await test.step('Verify login form is visible', async () => {
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible');
  });

  await test.step('Verify login unsuccessful', async () => {
    await loginPage.loginInvalid(INVALID_USERNAME, INVALID_PASSWORD);
    await expect(page).toHaveURL(loginPage.BASE_URL);
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible after unsuccessful login attempt');
    await expect(loginPage.errorMessage).toBeVisible();
    await log('Title text is not "Products" after unsuccessful login attempt');
    await log('Error message is visible after unsuccessful login attempt');
  });
  return; // optional explicit end
});

test('Unsuccessful Login, Invalid Username and Valid Password', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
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
  });

  await test.step('Verify login form is visible', async () => {
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible');
  });

  await test.step('Verify login unsuccessful', async () => {
    await loginPage.loginInvalidUser(INVALID_USERNAME, PASSWORD);
    await expect(page).toHaveURL(loginPage.BASE_URL);
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible after unsuccessful login attempt');
    await expect(loginPage.errorMessage).toBeVisible();
    await log('Title text is not "Products" after unsuccessful login attempt');
    await log('Error message is visible after unsuccessful login attempt');
  });
  return; // optional explicit end
});

test('Unsuccessful Login, Valid Username and Invalid Password', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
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
  });

  await test.step('Verify login form is visible', async () => {
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible');
  });

  await test.step('Verify login unsuccessful', async () => {
    await loginPage.loginInvalidPassword(USERNAME, INVALID_PASSWORD);
    await expect(page).toHaveURL(loginPage.BASE_URL);
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible after unsuccessful login attempt');
    await expect(loginPage.errorMessage).toBeVisible();
    await log('Title text is not "Products" after unsuccessful login attempt');
    await log('Error message is visible after unsuccessful login attempt');
  });
  return; // optional explicit end
});

test('Unsuccessful Login, Empty Username and Password', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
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
  });

  await test.step('Verify login form is visible', async () => {
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible');
  });

  await test.step('Verify login unsuccessful', async () => {
    await loginPage.loginEmptyCredentials(EMPTY_USERNAME, EMPTY_PASSWORD);
    await expect(page).toHaveURL(loginPage.BASE_URL);
    await expect(loginPage.loginForm).toBeVisible();
    await log('Login form is visible after unsuccessful login attempt');
    await expect(loginPage.errorMessage).toBeVisible();
    await log('Title text is not "Products" after unsuccessful login attempt');
    await log('Error message is visible after unsuccessful login attempt');
  });
  return; // optional explicit end
});
