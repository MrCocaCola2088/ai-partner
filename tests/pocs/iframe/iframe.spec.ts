import {expect, test} from '@playwright/test';
import {DashboardPage} from './pages/DashboardPage';

/**
 * @site Navigation Context
 * -----------------------------------------------
 * Application: Multi-tenant SaaS Dashboard (HumanEvolution Demo)
 * Entry:       /iframe/fixtures/login.html
 * Happy path:  login → dashboard → embedded payment widget (iframe) → confirm transaction
 *
 * Key HTML elements & preferred selectors:
 *   - [data-testid="email-input"]              Login email field
 *   - [data-testid="password-input"]           Login password
 *   - [data-testid="submit-login"]             Login button
 *   - nav[aria-label="Main"]                   Main navigation
 *   - [data-testid="embedded-widgets"]         Section containing iframes
 *   - [data-testid="payment-iframe"]           Payment provider iframe (frameLocator)
 *   - [data-testid="card-number"]              Inside payment iframe: card input
 *   - [data-testid="pay-now"]                  Inside payment iframe: submit button
 *   - [data-testid="analytics-iframe"]         Analytics chart iframe
 *   - [data-testid="chart-container"]          Inside analytics iframe
 *   - [data-testid="confirm-iframe"]           Nested confirmation iframe
 *
 * Known dynamic / flaky regions:
 *   - Iframe load delays (wait for frameLocator + content)
 *   - Cross-origin iframe restrictions (use frameLocator carefully)
 *   - Toast notifications after payment (role="status")
 *   - Loading skeletons while widgets hydrate
 *   - Tenant-specific branding inside iframes
 *
 * Agent / MCP notes:
 *   Prefer data-testid over CSS/XPath.
 *   Use page.frameLocator() or frameLocator() for nested contexts.
 *   Always wait for the iframe element to be attached before interacting.
 *   Cross-frame communication via postMessage can be asserted with page.evaluate.
 * -----------------------------------------------
 */

test.describe('Iframe & Nested Frames capability', () => {
  test.beforeEach(async ({page}) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();
  });

  test('interact with payment iframe and assert success', async ({page}) => {
    const dashboard = new DashboardPage(page);
    const paymentFrame = await dashboard.openPaymentWidget();

    await expect(paymentFrame.getByTestId('card-number')).toBeVisible();
    await paymentFrame.getByTestId('card-number').fill('4242424242424242');

    const messagePromise = page.evaluate(() => {
      return new Promise((resolve) => {
        window.addEventListener(
          'message',
          (event) => {
            if (event.data?.type === 'payment-success') resolve(event.data);
          },
          {once: true},
        );
      });
    });

    await paymentFrame.getByTestId('pay-now').click();

    await expect(paymentFrame.getByTestId('payment-status')).toHaveText('Payment successful');
    await expect(dashboard.parentPaymentEvent).toHaveText('Parent received payment-success');
    await expect(messagePromise).resolves.toMatchObject({type: 'payment-success'});
  });

  test('assert content isolation between nested frames', async ({page}) => {
    const dashboard = new DashboardPage(page);

    await expect(dashboard.paymentIframe.getByTestId('card-number')).toBeVisible();
    await expect(dashboard.analyticsIframe.getByTestId('chart-container')).toHaveText(/Revenue Chart/);
    await expect(dashboard.confirmIframe.getByTestId('confirm-copy')).toHaveText('Nested confirmation frame');

    await expect(page.getByTestId('dashboard-title')).toHaveText('Tenant Dashboard');
    await expect(dashboard.paymentIframe.getByTestId('chart-container')).toHaveCount(0);
    await expect(dashboard.analyticsIframe.getByTestId('card-number')).toHaveCount(0);
  });

  test('keyboard navigation into iframe (a11y bonus)', async ({page}) => {
    const dashboard = new DashboardPage(page);
    await page.keyboard.press('Tab');
    await dashboard.paymentIframe.getByTestId('card-number').focus();
    await expect(dashboard.paymentIframe.getByTestId('card-number')).toBeFocused();
  });
});
