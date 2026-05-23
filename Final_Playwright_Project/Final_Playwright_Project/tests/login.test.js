const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

// Force Playwright to clear the session ONLY for this file
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login Module', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
  });

  test('TC_LGN_01 - Valid login with correct credentials', async ({ page }) => {
    await loginPage.login('Admin', 'admin123');
    expect(await dashboardPage.isLoaded()).toBeTruthy();
    expect(page.url()).toContain('/dashboard');
  });

  test('TC_LGN_02 - Invalid login with wrong password', async () => {
    await loginPage.login('Admin', 'wrongpassword');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid credentials');
  });

  test('TC_LGN_03 - Invalid login with wrong username', async () => {
    await loginPage.login('WrongUser', 'admin123');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid credentials');
  });

  test('TC_LGN_04 - Login with empty username and password', async () => {
    await loginPage.login('', '');
    const errors = await loginPage.getRequiredErrors();
    expect(errors.length).toBeGreaterThanOrEqual(2);
    errors.forEach(err => expect(err).toContain('Required'));
  });

  test('TC_LGN_05 - Login with empty username only', async () => {
    await loginPage.login('', 'admin123');
    const errors = await loginPage.getRequiredErrors();
    expect(errors[0]).toContain('Required');
  });

  test('TC_LGN_06 - Login with empty password only', async () => {
    await loginPage.login('Admin', '');
    const errors = await loginPage.getRequiredErrors();
    expect(errors[0]).toContain('Required');
  });
});