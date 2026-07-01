import { test, expect } from '@fixtures/test.fixture';
import { TestTags } from '@utils/test-tags';
import { TestDataFactory } from '@data/test-data.factory';
import { logger } from '@utils/logger';

/**
 * Checkout Tests
 * Tests for complete checkout flow
 */

test.describe(`${TestTags.CHECKOUT} - Checkout Flow Tests`, () => {
  test.beforeEach(async ({ pageFactory }) => {
    logger.info('Setting up checkout test');
    const testData = TestDataFactory.getValidUserData();
    const loginPage = pageFactory.getLoginPage();
    const productsPage = pageFactory.getProductsPage();
    const cartPage = pageFactory.getCartPage();

    await loginPage.goto();
    await loginPage.login(testData.credentials.username, testData.credentials.password);
    await productsPage.verifyProductsPageIsLoaded();

    // Add product to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await pageFactory.page?.goto('/cart.html');
    await cartPage.verifyCartPageIsLoaded();
  });

  test(`${TestTags.SMOKE} ${TestTags.REGRESSION} - Complete successful checkout`, async ({
    pageFactory,
  }) => {
    const cartPage = pageFactory.getCartPage();
    const checkoutPage = pageFactory.getCheckoutPage();
    const checkoutData = TestDataFactory.getRandomCheckoutData();

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInfo(checkoutData);
    await checkoutPage.clickContinue();
    await checkoutPage.verifySummaryPageIsLoaded();

    const summary = await checkoutPage.getOrderSummary();
    expect(summary.subtotal).toBeTruthy();
    expect(summary.total).toBeTruthy();

    await checkoutPage.clickFinish();
    await checkoutPage.verifyOrderCompleted();
  });

  test(`${TestTags.REGRESSION} ${TestTags.NEGATIVE} - Missing first name shows error`, async ({
    pageFactory,
  }) => {
    const cartPage = pageFactory.getCartPage();
    const checkoutPage = pageFactory.getCheckoutPage();

    await cartPage.proceedToCheckout();

    const checkoutData = TestDataFactory.getRandomCheckoutData();
    checkoutData.firstName = '';
    await checkoutPage.fillCheckoutInfo(checkoutData);
    await checkoutPage.clickContinue();

    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toContain('First Name');
  });

  test(`${TestTags.REGRESSION} - Can continue shopping from cart`, async ({ pageFactory }) => {
    const cartPage = pageFactory.getCartPage();
    const productsPage = pageFactory.getProductsPage();

    await cartPage.continueShopping();
    await productsPage.verifyProductsPageIsLoaded();
  });
});
