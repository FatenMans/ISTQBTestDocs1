import { Page, Locator } from "@playwright/test";

export class RegisterPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly repeatedPassword: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly address1: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zip: Locator;
  readonly country: Locator;
  readonly saveAccountBtn: Locator;

  constructor(page: Page) {
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.repeatedPassword = page.locator('input[name="repeatedPassword"]');

    this.firstName = page.locator('input[name="account.firstName"]');
    this.lastName = page.locator('input[name="account.lastName"]');
    this.email = page.locator('input[name="account.email"]');
    this.phone = page.locator('input[name="account.phone"]');
    this.address1 = page.locator('input[name="account.address1"]');
    this.city = page.locator('input[name="account.city"]');
    this.state = page.locator('input[name="account.state"]');
    this.zip = page.locator('input[name="account.zip"]');
    this.country = page.locator('input[name="account.country"]');

    this.saveAccountBtn = page.locator('input[name="newAccount"]');
  }
}
