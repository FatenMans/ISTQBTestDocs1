import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly enterStoreLink: Locator;
  readonly signInLink: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly registerNowLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.enterStoreLink = page.locator('a:has-text("Enter the Store")');
    this.signInLink = page.locator('a:has-text("Sign In")');
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginBtn = page.locator('input[name="signon"]');
    this.registerNowLink = page.locator('text=Register Now');
  }
}
