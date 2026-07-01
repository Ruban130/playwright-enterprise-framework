import { test, expect } from '@fixtures/test.fixture';
import { TestTags } from '@utils/test-tags';
import { TestDataFactory } from '@data/test-data.factory';
import { logger } from '@utils/logger';

/**
 * Login Tests
 * Smoke and regression tests for authentication flows
 */

test.describe(`${TestTags.LOGIN} - Login Tests`, () => {
  test.beforeEach(async ({ pageFactory, page }) => {
    logger.info('Starting login test');
    const loginPage = pageFactory.getLoginPage();
    await loginPage.goto();
  });

  test(`${TestTags.SMOKE} ${TestTags.REGRESSION} - Valid user can login`, async ({
    pageFactory,
  }) => {
    const testData = TestDataFactory.getValidUserData();
    const loginPage = pageFactory.getLoginPage();
    const productsPage = pageFactory.getProductsPage();

    await loginPage.verifyLoginPageIsLoaded();
    await loginPage.login(testData.credentials.username, testData.credentials.password);
    await productsPage.verifyProductsPageIsLoaded();
  });

  test(`${TestTags.REGRESSION} ${TestTags.NEGATIVE} - Invalid credentials show error`, async ({
    pageFactory,
  }) => {
    const testData = TestDataFactory.getInvalidCredentialsData();
    const loginPage = pageFactory.getLoginPage();

    await loginPage.verifyLoginPageIsLoaded();
    await loginPage.login(testData.credentials.username, testData.credentials.password);

    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Epic sadface');
  });

  test(`${TestTags.REGRESSION} ${TestTags.NEGATIVE} - Locked out user receives error`, async ({
    pageFactory,
  }) => {
    const testData = TestDataFactory.getLockedOutUserData();
    const loginPage = pageFactory.getLoginPage();

    await loginPage.login(testData.credentials.username, testData.credentials.password);
    await loginPage.takeScreenshot('locked-out-error');

    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
  });

  test(`${TestTags.REGRESSION} - Empty credentials show validation error`, async ({
    pageFactory,
  }) => {
    const loginPage = pageFactory.getLoginPage();

    await loginPage.clickLoginButton();
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
  });
});
