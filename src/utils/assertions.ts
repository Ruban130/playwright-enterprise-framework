import { Page, expect } from '@playwright/test';
import { logger } from './logger';

/**
 * Custom assertion utilities for enhanced readability and debugging
 */

export class CustomAssertions {
  /**
   * Assert that element is visible
   */
  static async assertElementVisible(page: Page, selector: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeVisible();
      logger.info(`Element visible: ${selector}`);
    } catch (error) {
      logger.error(`Element not visible: ${selector}`, error);
      throw error;
    }
  }

  /**
   * Assert that element contains text
   */
  static async assertElementContainsText(
    page: Page,
    selector: string,
    text: string
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toContainText(text);
      logger.info(`Element contains text: ${text}`);
    } catch (error) {
      logger.error(`Element does not contain text: ${text}`, error);
      throw error;
    }
  }

  /**
   * Assert that page URL matches pattern
   */
  static async assertUrlMatches(page: Page, urlPattern: string | RegExp): Promise<void> {
    try {
      await expect(page).toHaveURL(urlPattern);
      logger.info(`URL matches: ${urlPattern}`);
    } catch (error) {
      logger.error(`URL does not match: ${urlPattern}`, error);
      throw error;
    }
  }

  /**
   * Assert that element has specific attribute value
   */
  static async assertElementAttribute(
    page: Page,
    selector: string,
    attribute: string,
    value: string
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toHaveAttribute(attribute, value);
      logger.info(`Element has attribute ${attribute}=${value}`);
    } catch (error) {
      logger.error(`Element does not have expected attribute`, error);
      throw error;
    }
  }

  /**
   * Assert that element count matches expected
   */
  static async assertElementCount(
    page: Page,
    selector: string,
    expectedCount: number
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toHaveCount(expectedCount);
      logger.info(`Element count matches: ${expectedCount}`);
    } catch (error) {
      logger.error(`Element count does not match: ${expectedCount}`, error);
      throw error;
    }
  }
}
