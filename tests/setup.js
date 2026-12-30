import { test as setup,expect } from "@playwright/test";

setup("Authenticate user", async({page})=>{
    await page.goto("/")

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.keyboard.press("Enter");

    await page.context().storageState({path:"playwright/user.json"})
})