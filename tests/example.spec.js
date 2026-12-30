// @ts-check
import {test, expect } from "../fixtures/fixtures";
import { request } from "@playwright/test";
import { configDotenv } from "dotenv";
configDotenv();

test("test saucedemo app",async({page,logout})=>{
  await page.goto('/inventory.html')
  await page.screenshot({path:"screenshots/tera naam diya.png"});
  const products = await page.locator(".inventory_item").filter({
    hasText: "$15.99"
  }).all();
  
  for (const product of products) {
    await product.getByRole("button",{name:"Add to cart"}).click();
  }
  await page.locator(".shopping_cart_link").click();
  await page.screenshot({path:"screenshots/cartuu.png"});
})

test("TEST post api", async ({ request }) => {

    const userBody = {
        name: "morpheus",
        job: "leader"
    };

    const res = await request.post("https://reqres.in/api/users", {
        data: userBody,
    });

    const responseBody = await res.json();

    console.log(responseBody);

    expect(res.status()).toBe(201);
    expect(responseBody.name).toBe(userBody.name);
    expect(responseBody.job).toBe(userBody.job);
    expect(responseBody.id).toBeDefined();
});