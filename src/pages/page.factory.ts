import { Page } from '@playwright/test';
import { LoginPage } from './login.page';
import { ProductsPage } from './products.page';
import { CartPage } from './cart.page';
import { CheckoutPage } from './checkout.page';

/**
 * Page Factory - Implements Factory Pattern
 * Provides centralized access to all page objects
 * Ensures single instance per page type per test
 */
export class PageFactory {
  private loginPage: LoginPage | null = null;
  private productsPage: ProductsPage | null = null;
  private cartPage: CartPage | null = null;
  private checkoutPage: CheckoutPage | null = null;

  constructor(private page: Page) {}

  getLoginPage(): LoginPage {
    if (!this.loginPage) {
      this.loginPage = new LoginPage(this.page);
    }
    return this.loginPage;
  }

  getProductsPage(): ProductsPage {
    if (!this.productsPage) {
      this.productsPage = new ProductsPage(this.page);
    }
    return this.productsPage;
  }

  getCartPage(): CartPage {
    if (!this.cartPage) {
      this.cartPage = new CartPage(this.page);
    }
    return this.cartPage;
  }

  getCheckoutPage(): CheckoutPage {
    if (!this.checkoutPage) {
      this.checkoutPage = new CheckoutPage(this.page);
    }
    return this.checkoutPage;
  }
}
