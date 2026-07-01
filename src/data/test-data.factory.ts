import { environment } from '@config/environment';
import { DataGenerator } from '@utils/data-generator';
import { ITestData } from '@types/index';

/**
 * Test data factory
 * Provides pre-configured test data for different scenarios
 */
export class TestDataFactory {
  /**
   * Valid user test data
   */
  static getValidUserData(): ITestData {
    return {
      credentials: {
        username: environment.credentials.validUsername,
        password: environment.credentials.validPassword,
      },
    };
  }

  /**
   * Invalid credentials test data
   */
  static getInvalidCredentialsData(): ITestData {
    return {
      credentials: {
        username: environment.credentials.invalidUsername,
        password: environment.credentials.invalidPassword,
      },
    };
  }

  /**
   * Locked out user test data
   */
  static getLockedOutUserData(): ITestData {
    return {
      credentials: {
        username: environment.credentials.lockedOutUser,
        password: environment.credentials.validPassword,
      },
    };
  }

  /**
   * Problem user test data
   */
  static getProblemUserData(): ITestData {
    return {
      credentials: {
        username: environment.credentials.problemUser,
        password: environment.credentials.validPassword,
      },
    };
  }

  /**
   * Random checkout data
   */
  static getRandomCheckoutData() {
    return DataGenerator.generateCheckoutData();
  }
}
