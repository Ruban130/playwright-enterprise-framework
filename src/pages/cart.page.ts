import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '@utils/logger';
import { CustomAssertions } from '@utils/assertions';

/**
 * Cart Page Object
 * Manages shopping cart interactions
 */
export class CartPage extends BasePage {
  protected pageUrl = '/cart.html';

  // Locators
  private readonly cartContainer = '.cart_container';
  private readonly cartItem = '.cart_item';
  private readonly cartItemName = '.inventory_item_name';
  private readonly cartItemPrice = '.inventory_item_price';
  private readonly cartItemQuantity = '.cart_quantity';
  private readonly removeButton = 'button[data-test^="remove"]';
  private readonly continueShoppingButton = '#continue-shopping';
  private readonly checkoutButton = '#checkout';
  private readonly cartBadge = '.shopping_cart_badge';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify cart page is loaded
   */
  async verifyCartPageIsLoaded(): Promise<void> {
    try {
      await CustomAssertions.assertElementVisible(this.page, this.cartContainer);
      logger.info('Cart page verified as loaded');
    } catch (error) {
      logger.error('Cart page verification failed', error);
      throw error;
    }
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount(): Promise<number> {
    try {
      const count = await this.page.locator(this.cartItem).count();
      logger.info(`Cart items count: ${count}`);
      return count;
    } catch (error) {
      logger.error('Failed to get cart items count', error);
      throw error;
    }
  }

  /**
   * Get all cart item names
   */
  async getCartItemNames(): Promise<string[]> {
    try {
      const names = await this.page.locator(this.cartItemName).allTextContents();
      logger.info(`Retrieved cart items: ${names.length}`);
      return names;
    } catch (error) {
      logger.error('Failed to get cart item names', error);
      throw error;
    }
  }

  /**
   * Remove item from cart by name
   */
  async removeItemFromCart(itemName: string): Promise<void> {
    try {
      const item = this.page.locator(this.cartItem).filter({ hasText: itemName });
      await item.locator(this.removeButton).click();
      logger.info(`Item removed from cart: ${itemName}`);
    } catch (error) {
      logger.error(`Failed to remove item: ${itemName}`, error);
      throw error;
    }
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    try {
      await this.page.click(this.checkoutButton);
      logger.info('Proceeding to checkout');
    } catch (error) {
      logger.error('Failed to proceed to checkout', error);
      throw error;
    }
  }

  /**
   * Continue shopping
   */
  async continueShopping(): Promise<void> {
    try {
      await this.page.click(this.continueShoppingButton);
      logger.info('Continuing shopping');
    } catch (error) {
      logger.error('Failed to continue shopping', error);
      throw error;
    }
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    try {
      const count = await this.getCartItemsCount();
      if (count === 0) {
        logger.info('Cart is empty');
      } else {
        throw new Error(`Expected empty cart, but found ${count} items`);
      }
    } catch (error) {
      logger.error('Cart verification failed', error);
      throw error;
    }
  }
}
