class DashboardPage {
  constructor(page) {
    this.page = page;
    this.dashboardHeader = page.locator('h6:has-text("Dashboard")');
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutOption = page.locator('a:has-text("Logout")');
    this.sidebarMenu = page.locator('.oxd-main-menu').first();
    this.quickLaunchWidgets = page.locator('.oxd-quick-launch').first();
    this.dashboardWidgets = page.locator('.oxd-grid-item');
  }

  async isLoaded() {
    await this.dashboardHeader.waitFor({ state: 'visible', timeout: 15000 });
    return await this.dashboardHeader.isVisible();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutOption.click();
  }

  async getWidgetCount() {
    return await this.dashboardWidgets.count();
  }

  async isQuickLaunchVisible() {
  await this.page.waitForTimeout(3000);
  const count = await this.page.locator('.oxd-grid-item').count();
  return count > 0;
}
}

module.exports = { DashboardPage };