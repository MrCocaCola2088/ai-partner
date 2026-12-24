import {expect, test} from '@playwright/test';
import {DashboardPage} from './pages/DashboardPage';

/**
 * Dedicated clock scenario: billing cycle rollover and session countdown
 * using page.clock without sleeps or Date.now hacks.
 */

test.describe('Clock scenario: billing cycle and countdown', () => {
  test('advances the billing date and expires the session countdown', async ({page}) => {
    await page.clock.install({time: new Date('2026-12-31T23:59:00Z')});
    await page.clock.pauseAt(new Date('2026-12-31T23:59:00Z'));

    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.nextBillingDate).toHaveText('2027-01-01');
    await expect(dashboard.sessionCountdown).toHaveText('60s remaining');
    await expect(dashboard.timeDisplay).toContainText('2026-12-31T23:59:00');
    await expect(dashboard.trialBanner).toContainText('expired');

    await page.clock.fastForward('00:30');
    await expect(dashboard.sessionCountdown).toHaveText('30s remaining');
    await expect(dashboard.nextBillingDate).toHaveText('2027-01-01');

    await page.clock.fastForward('00:30');
    await expect(dashboard.sessionCountdown).toHaveText('Session expired');
    await expect(dashboard.nextBillingDate).toHaveText('2027-02-01');

    await page.clock.fastForward('01:00');
    await expect(dashboard.nextBillingDate).toHaveText('2027-02-01');
    await expect(dashboard.timeDisplay).toContainText('2027-01-01T00:01:00');
  });
});
