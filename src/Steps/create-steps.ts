import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { AccountProvider } from "../datamanagement/provider/AccountProvider";
import { HomePage } from "../Pages/HomePages";
import { RegisterPage } from "../Pages/RegisterPage";

/* ================= GIVEN ================= */

Given("I will use {string} account", async function (
  accountRef: string
) {
  const accountProvider = AccountProvider.getInstance();
  this.account = accountProvider.fetch(accountRef);
});

Given("I am on the Petstore home page", async function () {
  await this.page.goto("https://petstore.octoperf.com/");
  this.attach(await this.page.screenshot({ fullPage: true }), 'image/png'); 
});

Given("I navigate to the Sign In page", { timeout: 60_000 }, async function () {
  const homePage = new HomePage(this.page);
  await homePage.signInLink.click();
});

/* ================= WHEN ================= */

When('I click on "Enter to the store"', { timeout: 60_000 }, async function () {
  const homePage = new HomePage(this.page);
  await homePage.enterStoreLink.click();
});

When('I click on "Register Now"', { timeout: 60_000 }, async function () {
  const homePage = new HomePage(this.page);
  await homePage.registerNowLink.click();
});

When("I fill the registration form with valid data",   { timeout: 60_000 },async function (
  
) {
  const registerPage = new RegisterPage(this.page);

  console.log("ACCOUNT USED ", this.account);

  await expect(registerPage.username).toBeVisible();

  await registerPage.username.fill(this.account.username);
  await registerPage.password.fill(this.account.password);
  await registerPage.repeatedPassword.fill(this.account.confirmPassword);
  await registerPage.firstName.fill(this.account.firstName);
  await registerPage.lastName.fill(this.account.lastName);
  await registerPage.email.fill(this.account.email);
  await registerPage.phone.fill(this.account.phone);
  await registerPage.address1.fill(this.account.address1);
  await registerPage.city.fill(this.account.city);
  await registerPage.state.fill(this.account.state);
  await registerPage.zip.fill(this.account.zip);
  await registerPage.country.fill(this.account.country);
});

When("I submit the registration form",  { timeout: 60_000 },async function () {
  const registerPage = new RegisterPage(this.page);
  await registerPage.saveAccountBtn.click();

   this.attach(await this.page.screenshot({ fullPage: true }), 'image/png'); 
});

/* ================= THEN ================= */

Then("I navigate again to the home page",  { timeout: 60_000 },async function () {
 const homePage = new HomePage(this.page);
  await homePage.signInLink.click();});
