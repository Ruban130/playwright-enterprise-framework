import { Page } from '@playwright/test';
import { logger } from './logger';

/**
 * Wait strategies for different scenarios
 * Provides helper methods for various wait conditions
 */

export class WaitStrategies {
  /**
   * Wait for element to be stable (not moving)
   */
  static async waitForElementStable(page: Page, selector: string, timeout = 5000): Promise<void> {
    try {
      await page.locator(selector).waitFor({ state: 'visible', timeout });
      logger.info(`Element stable: ${selector}`);
    } catch (error) {
      logger.error(`Element not stable: ${selector}`, error);
      throw error;
    }
  }

  /**
   * Wait for network idle
   */
  static async waitForNetworkIdle(page: Page, timeout = 5000): Promise<void> {
    try {
      await page.waitForLoadState('networkidle', { timeout });
      logger.info('Network idle');
    } catch (error) {
      logger.error('Network not idle', error);
      throw error;
    }
  }

  /**
   * Wait for DOM content loaded
   */
  static async waitForDOMContentLoaded(page: Page, timeout = 5000): Promise<void> {
    try {
      await page.waitForLoadState('domcontentloaded', { timeout });
      logger.info('DOM content loaded');
    } catch (error) {
      logger.error('DOM content load failed', error);
      throw error;
    }
  }

  /**
   * Wait for API response
   */
  static async waitForAPIResponse(
    page: Page,
    urlPattern: string | RegExp,
    timeout = 5000
  ): Promise<void> {
    try {
      await page.waitForResponse((response) => response.url().match(urlPattern));
      logger.info(`API response received: ${urlPattern}`);
    } catch (error) {
      logger.error(`API response not received: ${urlPattern}`, error);
      throw error;
    }
  }
}
