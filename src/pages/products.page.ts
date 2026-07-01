import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '@utils/logger';
import { CustomAssertions } from '@utils/assertions';
import { SortOption } from '@types/index';

/**
 * Products (Inventory) Page Object
 * Handles product listing, filtering, and sorting
 */
export class ProductsPage extends BasePage {
  protected pageUrl = '/inventory.html';

  // Locators
  private readonly inventoryContainer = '.inventory_container';
  private readonly inventoryItem = '.inventory_item';
  private readonly productName = '.inventory_item_name';
  private readonly productPrice = '.inventory_item_price';
  private readonly productDescription = '.inventory_item_desc';
  private readonly addToCartButton = 'button[data-test^="add-to-cart"]';
  private readonly removeButton = 'button[data-test^="remove"]';
  private readonly sortContainer = '.product_sort_container';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly burgerMenu = '#react-burger-menu-btn';
  private readonly logoutLink = '#logout_sidebar_link';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify products page is loaded
   */
  async verifyProductsPageIsLoaded(): Promise<void> {
    try {
      await CustomAssertions.assertElementVisible(this.page, this.inventoryContainer);
      logger.info('Products page verified as loaded');
    } catch (error) {
      logger.error('Products page verification failed', error);
      throw error;
    }
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    try {
      const products = await this.page.locator(this.productName).allTextContents();
      logger.info(`Retrieved ${products.length} products`);
      return products;
    } catch (error) {
      logger.error('Failed to get product names', error);
      throw error;
    }
  }

  /**
   * Add product to cart by name
   */
  async addProductToCart(productName: string): Promise<void> {
    try {
      const product = this.page
        .locator(this.inventoryItem)
        .filter({ hasText: productName });
      const addButton = product.locator('button');
      await addButton.click();
      logger.info(`Product added to cart: ${productName}`);
    } catch (error) {
      logger.error(`Failed to add product: ${productName}`, error);
      throw error;
    }
  }

  /**
   * Remove product from cart by name
   */
  async removeProductFromCart(productName: string): Promise<void> {
    try {
      const product = this.page
        .locator(this.inventoryItem)
        .filter({ hasText: productName });
      const removeButton = product.locator(this.removeButton);
      await removeButton.click();
      logger.info(`Product removed from cart: ${productName}`);
    } catch (error) {
      logger.error(`Failed to remove product: ${productName}`, error);
      throw error;
    }
  }

  /**
   * Get product price by name
   */
  async getProductPrice(productName: string): Promise<string> {
    try {
      const product = this.page
        .locator(this.inventoryItem)
        .filter({ hasText: productName });
      const price = await product.locator(this.productPrice).textContent();
      logger.debug(`Product price: ${price}`);
      return price || '';
    } catch (error) {
      logger.error(`Failed to get price for: ${productName}`, error);
      throw error;
    }
  }

  /**
   * Sort products
   */
  async sortProducts(sortOption: SortOption): Promise<void> {
    try {
      await this.page.selectOption(this.sortContainer, sortOption);
      logger.info(`Products sorted by: ${sortOption}`);
    } catch (error) {
      logger.error(`Failed to sort products: ${sortOption}`, error);
      throw error;
    }
  }

  /**
   * Verify inventory count matches expected
   */
  async verifyInventoryCount(expectedCount: number): Promise<void> {
    try {
      await CustomAssertions.assertElementCount(this.page, this.inventoryItem, expectedCount);
      logger.info(`Inventory count verified: ${expectedCount}`);
    } catch (error) {
      logger.error(`Inventory count mismatch. Expected: ${expectedCount}`, error);
      throw error;
    }
  }

  /**
   * Open burger menu
   */
  async openMenu(): Promise<void> {
    try {
      await this.page.click(this.burgerMenu);
      logger.debug('Menu opened');
    } catch (error) {
      logger.error('Failed to open menu', error);
      throw error;
    }
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    try {
      await this.openMenu();
      await this.page.click(this.logoutLink);
      logger.info('Logged out successfully');
    } catch (error) {
      logger.error('Logout failed', error);
      throw error;
    }
  }
}
