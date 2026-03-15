import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // 🔹 Page
  private readonly page: Page;

  // 🔹 Locators
  public readonly usernameInput: Locator;
  public readonly passwordInput: Locator;
  public readonly loginButton: Locator;
  public readonly registerNowLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // 🔹 Inputs
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');

    // 🔹 Buttons / Links
    this.loginButton = page.locator('input[name="signon"]');
    this.registerNowLink = page.locator('text=Register Now!');
  }

  
}
