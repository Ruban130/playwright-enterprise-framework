import { Page } from '@playwright/test';
import { logger } from '@utils/logger';

/**
 * Base Page Object Model class
 * Provides common functionality for all page objects
 * Implements Single Responsibility Principle (SRP)
 */
export abstract class BasePage {
  protected page: Page;
  protected pageUrl: string = '';

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to page
   */
  async goto(url?: string): Promise<void> {
    const targetUrl = url || this.pageUrl;
    try {
      await this.page.goto(targetUrl);
      logger.info(`Navigated to: ${targetUrl}`);
    } catch (error) {
      logger.error(`Navigation failed to: ${targetUrl}`, error);
      throw error;
    }
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(fileName: string): Promise<void> {
    try {
      await this.page.screenshot({ path: `./test-results/screenshots/${fileName}.png` });
      logger.info(`Screenshot taken: ${fileName}`);
    } catch (error) {
      logger.error(`Screenshot failed: ${fileName}`, error);
    }
  }

  /**
   * Wait for URL change
   */
  async waitForUrlChange(timeout = 5000): Promise<void> {
    try {
      await this.page.waitForURL('**/*', { timeout });
      logger.info('URL changed');
    } catch (error) {
      logger.error('URL did not change', error);
      throw error;
    }
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
