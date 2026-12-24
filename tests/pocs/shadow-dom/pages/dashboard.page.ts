import {type Locator, type Page} from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly userMenu: Locator;
  readonly notificationBell: Locator;
  readonly dataTable: Locator;
  readonly triggerToast: Locator;
  readonly createCustomer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userMenu = page.locator('[data-testid="user-menu"]');
    this.notificationBell = page.locator('[data-testid="notification-bell"]');
    this.dataTable = page.locator('[data-testid="main-data-table"]');
    this.triggerToast = page.locator('[data-testid="trigger-toast"]');
    this.createCustomer = page.getByRole('button', {name: 'Create customer'});
  }

  async goto() {
    await this.page.goto('/shadow-dom/fixtures/dashboard.html');
  }

  async openUserMenu() {
    await this.userMenu.click();
  }
}
