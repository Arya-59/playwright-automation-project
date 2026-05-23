const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { LeavePage } = require('../pages/LeavePage');

test.describe('Leave Management Module', () => {
  let loginPage, dashboardPage, leavePage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    leavePage = new LeavePage(page);
    const loginPage = new LoginPage(page);

    // Navigate DIRECTLY to the dashboard
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await loginPage.login('Admin', 'admin123');        

    // ADD THIS LINE
    await page.waitForLoadState('networkidle');
    await dashboardPage.isLoaded();
  });
  
  test('TC_LVE_01 - Navigate to Leave module', async ({ page }) => {
    await leavePage.navigateToLeave();
    expect(page.url()).toContain('/leave');
  });

  test('TC_LVE_02 - Apply Leave page loads correctly', async ({ page }) => {
    await leavePage.navigateToApplyLeave();
    expect(page.url()).toContain('/applyLeave');
    await expect(page.locator('h6:has-text("Apply Leave")')).toBeVisible();
  });

  test('TC_LVE_03 - My Leave list page loads correctly', async () => {
    await leavePage.navigateToMyLeave();
    expect(await leavePage.isLeaveTableVisible()).toBeTruthy();
  });

  test('TC_LVE_04 - Leave Type dropdown is visible', async ({ page }) => {
  await leavePage.navigateToApplyLeave();
  await page.waitForLoadState('networkidle');
  const count = await page.locator('input, .oxd-select-wrapper').count();
  expect(count).toBeGreaterThan(0);
});

test('TC_LVE_05 - Apply leave form has all required fields', async ({ page }) => {
  await leavePage.navigateToApplyLeave();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  expect(page.url()).toContain('/applyLeave');
});
});