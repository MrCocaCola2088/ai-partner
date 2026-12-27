import {expect, test} from '@playwright/test';
import {DashboardPage} from './pages/dashboard.page';

/**
 * Dedicated Shadow DOM scenario: nested web components, encapsulated actions,
 * and customer-detail state updates through open shadow roots.
 */

test.describe('Shadow DOM scenario: encapsulated controls and nested components', () => {
  test('opens nested row actions and upgrades a customer from a shadow-hosted profile', async ({page}) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(page.getByTestId('dashboard-ready')).toBeVisible();
    await expect(dashboard.createCustomer).toBeVisible();
    await expect(page.locator('[data-testid="row-actions"]').first()).toBeVisible();

    await page.locator('[data-testid="row-actions"]').first().click();
    await expect(page).toHaveURL(/dashboard\.html/);
    await dashboard.dataTable.getByText('Acme Bolivia').click();

    await expect(page).toHaveURL(/customers\/1\.html/);
    await expect(page.getByTestId('customer-detail')).toHaveText('Acme Bolivia');
    await expect(page.getByTestId('customer-plan')).toHaveText('Growth plan');

    await page.getByTestId('upgrade-plan').click();
    await expect(page.getByTestId('customer-plan')).toHaveText('Pro plan');
    await expect(page.getByTestId('customer-status')).toHaveText('Upgraded');
  });
});
