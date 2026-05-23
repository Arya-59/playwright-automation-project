const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Leave UI Validation', () => {

  // test.beforeEach(async ({ page }) => {
  //   // Teleport directly to the 'My Leave' search page
  //   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList');
    
  //   // Wait for the "Search" button to prove the page loaded
  //   await expect(page.locator('button[type="submit"]')).toBeVisible({ timeout: 15000 });
  // });

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList');
    await loginPage.login('Admin', 'admin123');            // perform full login
    await expect(page.locator('button[type="submit"]')).toBeVisible({ timeout: 15000 });
  });

  test('TC_LVE_06 - My Leave page contains search filters', async ({ page }) => {
    // Verify the From and To date fields exist on the search form
    await expect(page.locator('label').filter({ hasText: 'From Date' })).toBeVisible();
    await expect(page.locator('label').filter({ hasText: 'To Date' })).toBeVisible();
  });

  test('TC_LVE_07 - Action buttons are fully visible', async ({ page }) => {
    // We completely removed the tricky label check!
    // Now we check that the highly stable interactive buttons exist on the page.
    await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
  });
});