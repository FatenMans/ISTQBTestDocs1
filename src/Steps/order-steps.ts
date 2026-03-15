import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { OrderPage } from "../Pages/OrderPage";

let orderPage: OrderPage;

/* ================= GIVEN ================= */

Given("I access to the Petstore home page", async function () {
  await this.page.goto("https://petstore.octoperf.com/");
  orderPage = new OrderPage(this.page);
});

Given("I access to the sign in page", async function () {
  await orderPage.signInLink.click();
});

When("I login with my account", { timeout: 60_000 }, async function () {
  await expect(orderPage.usernameInput).toBeVisible();

  await orderPage.usernameInput.fill(this.account.username);
  await orderPage.passwordInput.fill(this.account.password);

  await orderPage.loginBtn.click();

  await expect(orderPage.fishCategory).toBeVisible();
});

When('I select the "fish" category', { timeout: 60_000 }, async function () {
  await orderPage.fishCategory.click();
});

When("I select a product", { timeout: 60_000 }, async function () {
  var orderPage = new OrderPage(this.page);
  await orderPage.firstProduct.click();

  this.attach(await this.page.screenshot({ fullPage: true }), 'image/png'); 
});

When("I add the product to the cart", { timeout: 60_000 }, async function () {
  //  important: bouton unique (first())
  await orderPage.addToCartBtn.first().click();
});

// Added to fix the bug: the test was trying to finalize the order without navigating to the cart page first, causing the locator 'form[name="cart"] input[type="submit"]' to not be visible.
// This step ensures we access the cart page before proceeding to checkout.
// When("I access to the cart",  { timeout: 60_000 },async function () {
//   await orderPage.cartLink.click();
// });

Then("I finalize my order", { timeout: 60_000 },async function () {

    // Added waitFor to ensure the locator is visible before clicking, fixing the timeout issue.
    await orderPage.proceedToCheckoutBtn.waitFor({ state: "visible" });
    await orderPage.proceedToCheckoutBtn.click();

    await orderPage.continueBtn.waitFor({ state: "visible" });
    await orderPage.continueBtn.click();

    await orderPage.confirmOrderBtn.waitFor({ state: "visible" });
    await orderPage.confirmOrderBtn.click();

    await expect(orderPage.successMessage)

      .toContainText("Thank you");
      this.attach(await this.page.screenshot({ fullPage: true }), 'image/png'); 
  }
  
);
