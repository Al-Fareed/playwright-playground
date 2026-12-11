// @ts-check
import { request } from "@playwright/test";
import { test, expect } from "../fixtures/fixtures";
import { configDotenv } from "dotenv";
configDotenv();
// test("has title", async ({ loggedInPage,logout }) => {
//   const page = loggedInPage;

//   await page.waitForLoadState("domcontentloaded");
//   await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

//   await expect(page).toHaveScreenshot("homepage.png");

//   await page
//     .locator(".inventory_item")
//     .filter({
//       hasText: "Sauce Labs Backpack",
//     })
//     .getByRole("button", { name: "Add to cart" })
//     .click();

//   await page.getByText("Sauce Labs Backpack").click();

//   await page.screenshot({ fullPage: true, path: "screenshooots/pdp.png" });
// });

test('test api', async({request}) => { 

  // const response = await request.get('https://reqres.in/api/users?page=2');
  // const responseBody = await response.json();
  // console.log("page nu,ber",responseBody.page);
  
  const uname = process.env.USERNAME
  const pass = process.env.PASSWORD
  const some = process.env.SOME_VAR
  console.log(uname);
  console.log(pass);
  console.log(some);
  // expect(response.status()).toBe(200)
 })