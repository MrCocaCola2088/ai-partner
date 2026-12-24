import {expect, test} from '@playwright/test';
import {DashboardPage} from './pages/DashboardPage';
import {LoginPage} from './pages/LoginPage';

/**
 * Dedicated iframe scenario: login, nested confirmation frame, postMessage, and focus.
 */

test.describe('Iframe scenario: nested confirm and cross-frame messaging', () => {
  test('logs in, confirms payment in the nested frame, and updates parent state', async ({page}) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('demo@humanevolution.online', 'demo123');

    const dashboard = new DashboardPage(page);
    await expect(dashboard.mainNav).toBeVisible();
    await expect(page.getByTestId('dashboard-title')).toHaveText('Tenant Dashboard');

    await dashboard.paymentIframe.getByTestId('card-number').fill('4242424242424242');
    await dashboard.confirmIframe.getByTestId('confirm-payment').focus();
    await expect(dashboard.confirmIframe.getByTestId('confirm-payment')).toBeFocused();
    await dashboard.confirmIframe.getByTestId('confirm-payment').click();

    await expect(dashboard.confirmIframe.getByTestId('confirm-status')).toHaveText('Confirmed');
    await expect(dashboard.paymentIframe.getByTestId('payment-status')).toHaveText('Payment confirmed');
    await expect(dashboard.parentPaymentEvent).toHaveText('Parent received payment-success');
    await expect(dashboard.analyticsIframe.getByTestId('chart-container')).toHaveText(/Revenue Chart/);
    await expect(page.getByTestId('dashboard-title')).toHaveText('Tenant Dashboard');
  });
});
