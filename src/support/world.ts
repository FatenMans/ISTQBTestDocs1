import { setWorldConstructor, World, world } from "@cucumber/cucumber";
import { Browser, Page } from "@playwright/test";
import { Account } from "../datamanagement/type/Account";

export class CustomWorld extends World{
  browser!: Browser;   // ✅ AJOUT ICI
  page!: Page;
  account!: Account;
}

setWorldConstructor(CustomWorld);
