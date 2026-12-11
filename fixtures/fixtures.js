import { test as base, expect } from '@playwright/test';

export const test = base.extend({

    // Login fixture
    loggedInPage: async ({ page }, use) => {

        // Setup: Login
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');

        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page).toHaveURL(
            'https://www.saucedemo.com/inventory.html'
        );

        // Hand over control to the test
        await use(page);
    },

    // Logout fixture
    logout: async ({ loggedInPage }, use) => {

        // Test execution happens here
        await use();

        // Teardown: Logout after test execution
        await loggedInPage.getByRole('button', {
            name: 'Open Menu'
        }).click();

        await loggedInPage.getByRole('button', {
            name: 'Logout'
        }).click();

        await expect(loggedInPage).toHaveURL(
            'https://www.saucedemo.com/'
        );

        console.log('User logged out successfully');
    }
});

export { expect };