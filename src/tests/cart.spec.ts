import { test, expect } from '@fixtures/test.fixture';
import { TestTags } from '@utils/test-tags';
import { TestDataFactory } from '@data/test-data.factory';
import { logger } from '@utils/logger';

/**
 * Cart Tests
 * Tests for shopping cart functionality
 */

test.describe(`${TestTags.CART} - Shopping Cart Tests`, () => {
  test.beforeEach(async ({ pageFactory }) => {
    logger.info('Setting up cart test');
    const testData = TestDataFactory.getValidUserData();
    const loginPage = pageFactory.getLoginPage();
    const productsPage = pageFactory.getProductsPage();

    await loginPage.goto();
    await loginPage.login(testData.credentials.username, testData.credentials.password);
    await productsPage.verifyProductsPageIsLoaded();
  });

  test(`${TestTags.SMOKE} ${TestTags.REGRESSION} - Add product to cart`, async ({
    pageFactory,
  }) => {
    const productsPage = pageFactory.getProductsPage();
    const productName = 'Sauce Labs Backpack';

    await productsPage.addProductToCart(productName);
    logger.info(`Product added: ${productName}`);
  });

  test(`${TestTags.REGRESSION} - Add multiple products to cart`, async ({ pageFactory }) => {
    const productsPage = pageFactory.getProductsPage();
    const cartPage = pageFactory.getCartPage();

    const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    for (const product of products) {
      await productsPage.addProductToCart(product);
    }

    await pageFactory.page?.goto('/cart.html');
    await cartPage.verifyCartPageIsLoaded();
    const cartItems = await cartPage.getCartItemsCount();
    expect(cartItems).toBe(products.length);
  });

  test(`${TestTags.REGRESSION} - Remove product from cart`, async ({ pageFactory }) => {
    const productsPage = pageFactory.getProductsPage();
    const cartPage = pageFactory.getCartPage();
    const productName = 'Sauce Labs Backpack';

    await productsPage.addProductToCart(productName);
    await pageFactory.page?.goto('/cart.html');
    await cartPage.verifyCartPageIsLoaded();

    await cartPage.removeItemFromCart(productName);
    await cartPage.verifyCartIsEmpty();
  });
});
