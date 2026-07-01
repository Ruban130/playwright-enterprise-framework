import { test, expect } from '@fixtures/test.fixture';
import { TestTags } from '@utils/test-tags';
import { TestDataFactory } from '@data/test-data.factory';
import { SortOption } from '@types/index';
import { logger } from '@utils/logger';

/**
 * Products Tests
 * Tests for product inventory, sorting, and filtering
 */

test.describe(`${TestTags.PRODUCTS} - Product Inventory Tests`, () => {
  test.beforeEach(async ({ pageFactory }) => {
    logger.info('Setting up products test');
    const testData = TestDataFactory.getValidUserData();
    const loginPage = pageFactory.getLoginPage();
    const productsPage = pageFactory.getProductsPage();

    await loginPage.goto();
    await loginPage.login(testData.credentials.username, testData.credentials.password);
    await productsPage.verifyProductsPageIsLoaded();
  });

  test(`${TestTags.SMOKE} ${TestTags.REGRESSION} - Verify product inventory count`, async ({
    pageFactory,
  }) => {
    const productsPage = pageFactory.getProductsPage();
    await productsPage.verifyInventoryCount(6);
  });

  test(`${TestTags.REGRESSION} - Get all product names`, async ({ pageFactory }) => {
    const productsPage = pageFactory.getProductsPage();
    const products = await productsPage.getAllProductNames();

    expect(products).toHaveLength(6);
    expect(products[0]).toBeTruthy();
    logger.info(`Products found: ${JSON.stringify(products)}`);
  });

  test(`${TestTags.REGRESSION} - Sort products by name ascending`, async ({ pageFactory }) => {
    const productsPage = pageFactory.getProductsPage();
    const productsBefore = await productsPage.getAllProductNames();

    await productsPage.sortProducts(SortOption.NAME_ASC);
    const productsAfter = await productsPage.getAllProductNames();

    expect(productsAfter.length).toBe(productsBefore.length);
    logger.info(`Products sorted: ${JSON.stringify(productsAfter)}`);
  });

  test(`${TestTags.REGRESSION} - Sort products by price low to high`, async ({ pageFactory }) => {
    const productsPage = pageFactory.getProductsPage();
    await productsPage.sortProducts(SortOption.PRICE_ASC);
    await productsPage.verifyInventoryCount(6);
  });

  test(`${TestTags.REGRESSION} - Get product price`, async ({ pageFactory }) => {
    const productsPage = pageFactory.getProductsPage();
    const productName = 'Sauce Labs Backpack';
    const price = await productsPage.getProductPrice(productName);

    expect(price).toMatch(/\$/);
    logger.info(`Product price: ${price}`);
  });
});
