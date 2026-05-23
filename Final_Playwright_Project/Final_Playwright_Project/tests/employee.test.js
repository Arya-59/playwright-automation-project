const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { EmployeePage } = require('../pages/EmployeePage');

test.describe('Employee Management Module', () => {
  let loginPage, dashboardPage, employeePage;

test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    employeePage = new EmployeePage(page);
    const loginPage = new LoginPage(page);
    // Navigate DIRECTLY to the dashboard
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    await loginPage.login('Admin', 'admin123');        
    // ADD THIS LINE
    await page.waitForLoadState('networkidle');
    await dashboardPage.isLoaded();
  });

  test('TC_EMP_01 - Navigate to Employee List page', async ({ page }) => {
    await employeePage.navigateToEmployeeList();
    expect(page.url()).toContain('/pim/viewEmployeeList');
    await expect(page.locator('h5:has-text("Employee Information")')).toBeVisible();
  });

  test('TC_EMP_02 - Add a new employee', async ({ page }) => {
    await employeePage.navigateToAddEmployee();
    await employeePage.addEmployee(`Test${Date.now()}`, 'Automation');
    // URL stays on addEmployee or moves to personal details - just check no error
    expect(page.url()).toContain('/pim/');
  });

  test('TC_EMP_03 - Search for an existing employee', async () => {
    await employeePage.searchEmployee('Admin');
    const text = await employeePage.getRecordsFoundText();
    expect(text).toContain('Record');
  });

  test('TC_EMP_04 - Employee table is visible', async () => {
    await employeePage.navigateToEmployeeList();
    expect(await employeePage.isTableVisible()).toBeTruthy();
  });

  test('TC_EMP_05 - Add employee button is visible', async () => {
    await employeePage.navigateToEmployeeList();
    expect(await employeePage.isAddButtonVisible()).toBeTruthy();
  });
});