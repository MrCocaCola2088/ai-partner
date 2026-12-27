import {type Locator, type Page} from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly trialBanner: Locator;
  readonly scheduledReportButton: Locator;
  readonly nextBillingDate: Locator;
  readonly timeDisplay: Locator;
  readonly sessionCountdown: Locator;
  readonly reportStatus: Locator;

  constructor(page: Page) {
    this.page = page;
    this.trialBanner = page.getByTestId('trial-banner');
    this.scheduledReportButton = page.getByTestId('run-scheduled-report');
    this.nextBillingDate = page.getByTestId('next-billing-date');
    this.timeDisplay = page.getByTestId('current-time');
    this.sessionCountdown = page.getByTestId('session-countdown');
    this.reportStatus = page.getByTestId('report-status');
  }

  async goto() {
    await this.page.goto('/clock/fixtures/dashboard.html');
  }

  async getTrialDaysRemaining(): Promise<string | null> {
    return await this.trialBanner.textContent();
  }
}
