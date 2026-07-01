/**
 * Common type definitions for the framework
 */

export interface ICredentials {
  username: string;
  password: string;
}

export interface IProduct {
  id: string;
  name: string;
  price: number;
  description?: string;
}

export interface ICartItem extends IProduct {
  quantity: number;
}

export interface ICheckoutData {
  firstName: string;
  lastName: string;
  zipCode: string;
}

export interface ITestData {
  credentials: ICredentials;
  products?: IProduct[];
  checkoutData?: ICheckoutData;
}

export enum SortOption {
  NAME_ASC = 'az',
  NAME_DESC = 'za',
  PRICE_ASC = 'lohi',
  PRICE_DESC = 'hilo',
}

export enum TestTag {
  SMOKE = '@smoke',
  REGRESSION = '@regression',
  SANITY = '@sanity',
}
