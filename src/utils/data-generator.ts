import { faker } from 'faker';
import { ICheckoutData } from '@types/index';

/**
 * Test data generation utility using Faker
 * Provides realistic test data for various scenarios
 */

export class DataGenerator {
  /**
   * Generate random checkout data
   */
  static generateCheckoutData(): ICheckoutData {
    return {
      firstName: faker.name.firstName(),
      lastName: faker.name.lastName(),
      zipCode: faker.datatype.number({ min: 10000, max: 99999 }).toString(),
    };
  }

  /**
   * Generate random email address
   */
  static generateEmail(): string {
    return faker.internet.email();
  }

  /**
   * Generate random phone number
   */
  static generatePhoneNumber(): string {
    return faker.phone.number('###-###-####');
  }

  /**
   * Generate random product name
   */
  static generateProductName(): string {
    return faker.commerce.productName();
  }

  /**
   * Generate random price
   */
  static generatePrice(): number {
    return parseFloat(faker.commerce.price({ min: 10, max: 100, dec: 2 }));
  }

  /**
   * Generate random UUID
   */
  static generateUUID(): string {
    return faker.datatype.uuid();
  }
}
