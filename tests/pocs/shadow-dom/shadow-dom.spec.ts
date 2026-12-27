import {expect, test} from '@playwright/test';
import {DashboardPage} from './pages/dashboard.page';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Multi-tenant SaaS Dashboard (modern web components)
 * Entry:       /shadow-dom/fixtures/login.html
 * Happy path:  login → dashboard → customers → detail (shadow-hosted widgets)
 *
 * Key HTML elements & preferred selectors (Shadow DOM piercing):
 *   - [data-testid="email-input"]              Login email (light DOM)
 *   - [data-testid="password-input"]           Login password
 *   - [data-testid="submit-login"]             Login button
 *   - [data-testid="user-menu"]                Avatar menu (inside <app-user-menu> shadow root)
 *   - [data-testid="notification-bell"]        Bell icon (inside <notification-center> shadow)
 *   - [data-testid="main-data-table"]          Customers table (inside <data-grid> web component)
 *   - [data-testid="row-actions"]              Action menu on table row (nested shadow)
 *   - role=button[name="Create customer"]      Primary CTA
 *
 * Known dynamic regions:
 *   - Toast notifications rendered in <toast-stack> shadow root
 *   - Loading skeletons inside data-grid
 *   - Modal dialogs opened from shadow-hosted buttons
 *   - Live-updating counters in shadow components
 *
 * Agent / MCP notes:
 *   Prefer data-testid over piercing CSS. Playwright auto-pierces open shadow roots.
 *   Use page.locator('[data-testid="..."]') — it works across shadow boundaries.
 *   For closed shadow roots, expose test hooks or use evaluate.
 *   After login wait for [data-testid="dashboard-ready"] or networkidle.
 * -----------------------------------------------
 */

test.describe('Shadow DOM & Web Components – SaaS Dashboard', () => {
  test.beforeEach(async ({page}) => {
    await page.goto('/shadow-dom/fixtures/login.html');
  });

  test('logs in and reaches dashboard with shadow-hosted widgets', async ({page}) => {
    await page.getByTestId('email-input').fill('demo@humanevolution.online');
    await page.getByTestId('password-input').fill('demo-password');
    await page.getByTestId('submit-login').click();

    await expect(page.getByTestId('dashboard-ready')).toBeVisible({timeout: 10000});
    await expect(page.getByRole('navigation', {name: 'Main'})).toBeVisible();
  });

  test('interacts with shadow-hosted user menu and data table', async ({page}) => {
    await page.getByTestId('email-input').fill('demo@humanevolution.online');
    await page.getByTestId('password-input').fill('demo-password');
    await page.getByTestId('submit-login').click();
    await expect(page.getByTestId('dashboard-ready')).toBeVisible();

    const dashboard = new DashboardPage(page);

    await dashboard.userMenu.click();
    await expect(page.getByRole('menu')).toBeVisible();

    await dashboard.notificationBell.click();
    await expect(page.getByTestId('notification-panel')).toBeVisible();

    await expect(dashboard.dataTable).toBeVisible();
    const firstRow = dashboard.dataTable.locator('[data-testid="customer-row"]').first();
    await firstRow.click();
    await expect(page).toHaveURL(/customers\/\d+/);
  });

  test('handles dynamic content inside shadow roots', async ({page}) => {
    await page.goto('/shadow-dom/fixtures/dashboard.html');
    await page.getByTestId('trigger-toast').click();
    await expect(page.getByRole('status')).toContainText(/saved|updated/i);
  });
});
