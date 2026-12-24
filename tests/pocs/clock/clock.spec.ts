import {expect, test} from '@playwright/test';
import {DashboardPage} from './pages/DashboardPage';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Multi-tenant SaaS Billing & Scheduling Demo
 * Entry:       /clock/fixtures/login.html
 * Happy path:  login → dashboard → billing status → scheduled report
 *
 * Key HTML elements & preferred selectors (prefer data-testid):
 *   - [data-testid="email-input"]              Login email field
 *   - [data-testid="password-input"]           Login password
 *   - [data-testid="submit-login"]             Login button
 *   - [data-testid="trial-banner"]             Trial status banner (time-sensitive)
 *   - [data-testid="current-time"]             Live clock display
 *   - [data-testid="next-billing-date"]        Next billing cycle date
 *   - [data-testid="run-scheduled-report"]     Button that triggers time-based report
 *   - [data-testid="report-status"]            Report generation status
 *   - nav[aria-label="Main"] a[href="./dashboard.html"]
 *
 * Known dynamic regions:
 *   - Trial countdown updates every minute
 *   - Toast notifications after report run (role="status")
 *   - Loading skeletons while calculating next billing
 *   - Date pickers that depend on current system time
 *
 * Agent / MCP notes:
 *   Use page.clock to freeze or advance time for deterministic tests.
 *   Prefer getByTestId over text or CSS selectors.
 *   After login wait for [data-testid="dashboard-ready"] or navigation role.
 * -----------------------------------------------
 */

test.describe('Clock / Time Mocking – SaaS trial & scheduling', () => {
  test.beforeEach(async ({page}) => {
    await page.clock.install({time: new Date('2026-12-01T00:00:00Z')});
    await page.clock.pauseAt(new Date('2026-12-01T00:00:00Z'));
    await page.goto('/clock/fixtures/login.html');
    await page.getByTestId('email-input').fill('demo@humanevolution.online');
    await page.getByTestId('password-input').fill('demo123');
    await page.getByTestId('submit-login').click();
    await expect(page.getByRole('navigation', {name: 'Main'})).toBeVisible();
  });

  test('trial banner updates when clock is advanced', async ({page}) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await page.clock.setFixedTime(new Date('2026-12-01T00:00:00Z'));
    await page.clock.runFor(250);
    await expect(dashboard.trialBanner).toContainText('14 days');

    await page.clock.fastForward(10 * 24 * 60 * 60 * 1000);
    await expect(dashboard.trialBanner).toContainText('4 days');

    await page.clock.setFixedTime(new Date('2026-12-20T00:00:00Z'));
    await page.clock.runFor(250);
    await expect(dashboard.trialBanner).toContainText('expired');
  });

  test('scheduled report becomes available after clock advance', async ({page}) => {
    const dashboard = new DashboardPage(page);
    await page.clock.pauseAt(new Date('2026-12-22T08:59:00Z'));
    await dashboard.goto();

    await expect(dashboard.scheduledReportButton).toBeDisabled();

    await page.clock.fastForward('02:00');
    await expect(dashboard.scheduledReportButton).toBeEnabled();

    await dashboard.scheduledReportButton.click();
    await expect(page.getByTestId('report-status')).toHaveText('Report generated');
  });
});
