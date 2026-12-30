import { test as base, expect } from '@playwright/test';

export const test = base.extend({
    logout: async({page},use)=>{
        await use()
        await page.getByRole("button",{name:"Open Menu"}).click();
        await page.getByText("Logout").click();
    }
})

export {expect};