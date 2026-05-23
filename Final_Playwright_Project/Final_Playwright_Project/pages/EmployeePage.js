class EmployeePage {
  constructor(page) {
    this.page = page;
    this.addEmployeeButton = page.locator('button:has-text("Add")');
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.locator('button[type="submit"]');
    this.searchInput = page.locator(
      '.oxd-input-group:has(.oxd-label:has-text("Employee Name")) input'
    );
    this.recordsFound = page.locator('.oxd-text--span').filter({ hasText: 'Record' });
    this.employeeTable = page.locator('.oxd-table-card').first();
    this.successToast = page.locator('.oxd-toast--success');
  }

  async navigateToEmployeeList() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await this.page.waitForLoadState('load');
  }

  async navigateToAddEmployee() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee');
    await this.page.waitForLoadState('load');
  }

  async addEmployee(firstName, lastName) {
    await this.firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
    await this.page.waitForTimeout(3000);
  }

  async searchEmployee(name) {
    await this.navigateToEmployeeList();
    await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.searchInput.fill(name);
    await this.page.waitForTimeout(1500);
    await this.page.locator('button[type="submit"]').last().click();
    await this.page.waitForLoadState('networkidle');
  }

  async getRecordsFoundText() {
    await this.page.waitForTimeout(2000);
    return await this.recordsFound.first().textContent();
  }

  async isAddButtonVisible() {
    await this.page.waitForLoadState('networkidle');
    return await this.page.locator('button:has-text("Add")').isVisible();
  }

  async isTableVisible() {
    await this.page.waitForLoadState('networkidle');
    const count = await this.page.locator('.oxd-table-card').count();
    return count > 0;
  }
}

module.exports = { EmployeePage };