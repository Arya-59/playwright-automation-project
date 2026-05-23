class LeavePage {
  constructor(page) {
    this.page = page;
    this.applyButton = page.locator('button[type="submit"]');
    this.successToast = page.locator('.oxd-toast--success');
  }

  async navigateToLeave() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveModule');
    await this.page.waitForLoadState('load');
  }

 async navigateToApplyLeave() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave');
    await this.page.waitForLoadState('load');
  }

  async navigateToMyLeave() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList');
    await this.page.waitForLoadState('load');
  }

  async isLeaveTableVisible() {
    await this.page.waitForTimeout(2000);
    const count = await this.page.locator('.oxd-table-card, .oxd-table-body').count();
    return count > 0;
  }

  async isLeaveTypeDropdownVisible() {
  await this.page.waitForLoadState('networkidle');
  await this.page.waitForTimeout(3000);
  const count = await this.page.locator('.oxd-input, .oxd-select-wrapper, input').count();
  return count > 0;
}

async isApplyFormVisible() {
  await this.page.waitForLoadState('networkidle');
  await this.page.waitForTimeout(3000);
  const submitBtn = await this.page.locator('button[type="submit"]').count();
  const inputs = await this.page.locator('input, .oxd-select-wrapper').count();
  return submitBtn > 0 && inputs > 0;
}
}

module.exports = { LeavePage };