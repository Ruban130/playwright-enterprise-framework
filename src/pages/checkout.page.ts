import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '@utils/logger';
import { ICheckoutData } from '@types/index';

/**
 * Checkout Page Object
 * Manages checkout flow and information entry
 */
export class CheckoutPage extends BasePage {
  protected pageUrl = '/checkout-step-one.html';

  // Locators - Step One
  private readonly firstNameInput = '[data-test="firstName"]';
  private readonly lastNameInput = '[data-test="lastName"]';
  private readonly zipCodeInput = '[data-test="postalCode"]';
  private readonly continueButton = '[data-test="continue"]';
  private readonly errorMessage = '[data-test="error"]';

  // Locators - Step Two
  private readonly checkoutSummary = '.summary_info';
  private readonly summarySubtotal = '.summary_subtotal_label';
  private readonly summaryTax = '.summary_tax_label';
  private readonly summaryTotal = '.summary_total_label';
  private readonly finishButton = '[data-test="finish"]';

  // Locators - Confirmation
  private readonly confirmationMessage = '.complete-header';
  private readonly backHomeButton = '[data-test="back-to-products"]';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Fill checkout information
   */
  async fillCheckoutInfo(data: ICheckoutData): Promise<void> {
    try {
      logger.info('Filling checkout information');
      await this.page.fill(this.firstNameInput, data.firstName);
      await this.page.fill(this.lastNameInput, data.lastName);
      await this.page.fill(this.zipCodeInput, data.zipCode);
      logger.info('Checkout information filled');
    } catch (error) {
      logger.error('Failed to fill checkout information', error);
      await this.takeScreenshot('checkout-fill-failure');
      throw error;
    }
  }

  /**
   * Click continue button
   */
  async clickContinue(): Promise<void> {
    try {
      await this.page.click(this.continueButton);
      logger.info('Continue button clicked');
    } catch (error) {
      logger.error('Failed to click continue button', error);
      throw error;
    }
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    try {
      const error = await this.page.textContent(this.errorMessage);
      return error || '';
    } catch {
      return '';
    }
  }

  /**
   * Verify summary page is loaded
   */
  async verifySummaryPageIsLoaded(): Promise<void> {
    try {
      await this.page.waitForSelector(this.checkoutSummary);
      logger.info('Summary page verified as loaded');
    } catch (error) {
      logger.error('Summary page verification failed', error);
      throw error;
    }
  }

  /**
   * Get order summary
   */
  async getOrderSummary(): Promise<{ subtotal: string; tax: string; total: string }> {
    try {
      const subtotal = await this.page.textContent(this.summarySubtotal);
      const tax = await this.page.textContent(this.summaryTax);
      const total = await this.page.textContent(this.summaryTotal);
      logger.info('Order summary retrieved');
      return {
        subtotal: subtotal || '',
        tax: tax || '',
        total: total || '',
      };
    } catch (error) {
      logger.error('Failed to get order summary', error);
      throw error;
    }
  }

  /**
   * Click finish button
   */
  async clickFinish(): Promise<void> {
    try {
      await this.page.click(this.finishButton);
      logger.info('Finish button clicked');
    } catch (error) {
      logger.error('Failed to click finish button', error);
      throw error;
    }
  }

  /**
   * Verify order completion
   */
  async verifyOrderCompleted(): Promise<void> {
    try {
      await this.page.waitForSelector(this.confirmationMessage);
      const message = await this.page.textContent(this.confirmationMessage);
      logger.info(`Order completed: ${message}`);
    } catch (error) {
      logger.error('Order completion verification failed', error);
      throw error;
    }
  }

  /**
   * Back to products
   */
  async backToProducts(): Promise<void> {
    try {
      await this.page.click(this.backHomeButton);
      logger.info('Navigating back to products');
    } catch (error) {
      logger.error('Failed to navigate back to products', error);
      throw error;
    }
  }
}
