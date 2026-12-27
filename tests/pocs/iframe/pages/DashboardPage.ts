import {type FrameLocator, type Locator, type Page} from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly mainNav: Locator;
  readonly embedSection: Locator;
  readonly paymentIframe: FrameLocator;
  readonly analyticsIframe: FrameLocator;
  readonly confirmIframe: FrameLocator;
  readonly parentPaymentEvent: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainNav = page.getByRole('navigation', {name: 'Main'});
    this.embedSection = page.getByTestId('embedded-widgets');
    this.paymentIframe = page.frameLocator('[data-testid="payment-iframe"]');
    this.analyticsIframe = page.frameLocator('[data-testid="analytics-iframe"]');
    this.confirmIframe = this.paymentIframe.frameLocator('[data-testid="confirm-iframe"]');
    this.parentPaymentEvent = page.getByTestId('parent-payment-event');
  }

  async goto() {
    await this.page.goto('/iframe/fixtures/dashboard.html');
  }

  async openPaymentWidget() {
    await this.embedSection.scrollIntoViewIfNeeded();
    return this.paymentIframe;
  }
}
