import { Page, Locator } from "@playwright/test";

export class OrderPage {
  readonly page: Page;

  /* ========== HOME / LOGIN ========== */
  readonly enterStoreLink: Locator;
  readonly signInLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;

  /* ========== CATALOG ========== */
  readonly fishCategory: Locator;
  readonly firstProduct: Locator;
  readonly addToCartBtn: Locator;
  readonly cartLink: Locator;

  /* ========== CHECKOUT ========== */
  readonly proceedToCheckoutBtn: Locator;
  readonly continueBtn: Locator;
  readonly confirmOrderBtn: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    /* ---------- Home / Login ---------- */
    this.enterStoreLink = page.locator('xpath=//a[contains(text(),"Enter the Store")]');
    this.signInLink = page.locator('xpath=//a[contains(text(),"Sign In")]');
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginBtn = page.locator('input[name="signon"]');

    /* ---------- Catalog ---------- */
    this.fishCategory = page.locator('xpath=//img[contains(@src,"fish_icon")]/parent::a');
    this.firstProduct = page.locator('xpath=//a[contains(@href,"viewProduct")]').first();
    this.addToCartBtn = page.locator('xpath=//a[contains(@href,"addItemToCart")]').first();
    this.cartLink = page.locator('xpath=//*[@id="Cart"]/a');

    /* ---------- Checkout Corrigés ---------- */
    
    this.proceedToCheckoutBtn = page.locator('//*[@id="Cart"]/a');

    // 2. Bouton "Continue" (Cible l'attribut name pour éviter le conflit avec Search)
    this.continueBtn = page.locator('//*[@id="Catalog"]/form/input');
    

    // 3. Bouton "Confirm" (Cible le lien spécifique de confirmation)
    this.confirmOrderBtn = page.locator('a.Button[href*="confirmed=true"]');

    // 4. Message de succès (Cible le <li> spécifique)
    this.successMessage = page.locator('li:has-text("Thank you, your order has been submitted")');
  }
}