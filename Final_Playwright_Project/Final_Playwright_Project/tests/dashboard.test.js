const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test.describe('Dashboard Module', () => {
  let loginPage, dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    const loginPage = new LoginPage(page);
    // Navigate DIRECTLY to the dashboard
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await loginPage.login('Admin', 'admin123');        
    // ADD THIS LINE to wait for the network to settle
    await page.waitForLoadState('networkidle'); 
    await dashboardPage.isLoaded();
  });

  test('TC_DASH_01 - Dashboard loads after login', async ({ page }) => {
    expect(page.url()).toContain('/dashboard');
    expect(await dashboardPage.isLoaded()).toBeTruthy();
  });

  test('TC_DASH_02 - Dashboard widgets are visible', async () => {
    const count = await dashboardPage.getWidgetCount();
    expect(count).toBeGreaterThan(0);
  });

  test('TC_DASH_03 - Quick launch section is visible', async () => {
    expect(await dashboardPage.isQuickLaunchVisible()).toBeTruthy();
  });

  test('TC_DASH_04 - Sidebar navigation is visible', async () => {
    expect(await dashboardPage.sidebarMenu.isVisible()).toBeTruthy();
  });

  test.skip('TC_DASH_05 - Logout works correctly', async ({ page }) => {
    await dashboardPage.logout();
    await page.waitForURL('**/auth/login');
    expect(page.url()).toContain('/auth/login');
  });
});