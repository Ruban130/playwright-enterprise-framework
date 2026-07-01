import { test as base } from '@playwright/test';
import { PageFactory } from '@pages/page.factory';
import { logger } from '@utils/logger';

/**
 * Custom fixtures for the framework
 * Provides page objects and utilities to all tests
 * Implements Dependency Injection pattern
 */

type CustomFixtures = {
  pageFactory: PageFactory;
};

export const test = base.extend<CustomFixtures>({
  pageFactory: async ({ page }, use) => {
    logger.info('Creating page factory fixture');
    const pageFactory = new PageFactory(page);
    await use(pageFactory);
    logger.info('Page factory fixture cleanup');
  },
});

export { expect } from '@playwright/test';
