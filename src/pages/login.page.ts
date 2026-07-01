import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '@utils/logger';
import { CustomAssertions } from '@utils/assertions';

/**
 * Login Page Object
 * Encapsulates all login-related interactions and locators
 */
export class LoginPage extends BasePage {
  protected pageUrl = '/';

  // Locators - Private to enforce encapsulation
  private readonly usernameInput = '[data-test="username"]';
  private readonly passwordInput = '[data-test="password"]';
  private readonly loginButton = '[data-test="login-button"]';
  private readonly errorMessage = '[data-test="error"]';
  private readonly loginContainer = '.login_container';
  private readonly loginLogo = '.login_logo';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Perform login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    try {
      logger.info(`Attempting login with username: ${username}`);
      await this.fillUsername(username);
      await this.fillPassword(password);
      await this.clickLoginButton();
      logger.info('Login completed successfully');
    } catch (error) {
      logger.error('Login failed', error);
      await this.takeScreenshot('login-failure');
      throw error;
    }
  }

  /**
   * Fill username field
   */
  async fillUsername(username: string): Promise<void> {
    try {
      await this.page.fill(this.usernameInput, username);
      logger.debug(`Username filled: ${username}`);
    } catch (error) {
      logger.error(`Failed to fill username: ${username}`, error);
      throw error;
    }
  }

  /**
   * Fill password field
   */
  async fillPassword(password: string): Promise<void> {
    try {
      await this.page.fill(this.passwordInput, password);
      logger.debug('Password filled');
    } catch (error) {
      logger.error('Failed to fill password', error);
      throw error;
    }
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    try {
      await this.page.click(this.loginButton);
      logger.debug('Login button clicked');
    } catch (error) {
      logger.error('Failed to click login button', error);
      throw error;
    }
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    try {
      const errorText = await this.page.textContent(this.errorMessage);
      logger.info(`Error message: ${errorText}`);
      return errorText || '';
    } catch (error) {
      logger.error('Failed to get error message', error);
      throw error;
    }
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageIsLoaded(): Promise<void> {
    try {
      await CustomAssertions.assertElementVisible(this.page, this.loginContainer);
      await CustomAssertions.assertElementVisible(this.page, this.loginLogo);
      logger.info('Login page verified as loaded');
    } catch (error) {
      logger.error('Login page verification failed', error);
      throw error;
    }
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageVisible(): Promise<boolean> {
    try {
      return await this.page.locator(this.errorMessage).isVisible();
    } catch {
      return false;
    }
  }
}
