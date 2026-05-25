// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Flow - Happy Path Scenarios', () => {
  test('Complete checkout with valid information', async ({ page }) => {
    // Navigate to SauceDemo application
    await page.goto('https://www.saucedemo.com');
    await expect(page).toHaveTitle('Swag Labs');

    // Login with standard_user / secret_sauce
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/.*inventory\.html/);

    // Add Sauce Labs Backpack ($29.99) to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Add Sauce Labs Bike Light ($9.99) to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Navigate to cart page
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/.*cart\.html/);

    // Verify cart displays 2 items with correct totals ($39.98)
    const backpackItem = page.locator('text=Sauce Labs Backpack');
    const bikeLightItem = page.locator('text=Sauce Labs Bike Light');
    await expect(backpackItem).toBeVisible();
    await expect(bikeLightItem).toBeVisible();
    await expect(page.locator('text=$29.99')).toBeVisible();
    await expect(page.locator('text=$9.99')).toBeVisible();

    // Click Checkout button
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);

    // Fill checkout form: First Name: 'John', Last Name: 'Doe', Zip: '90210'
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');

    // Click Continue button
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);

    // Verify order overview page displays all items, prices, tax, and total
    await expect(page.locator('text=Sauce Labs Backpack')).toBeVisible();
    await expect(page.locator('text=Sauce Labs Bike Light')).toBeVisible();
    await expect(page.locator('text=$29.99')).toBeVisible();
    await expect(page.locator('text=$9.99')).toBeVisible();
    await expect(page.locator('text=Item total: $39.98')).toBeVisible();
    await expect(page.locator('text=Tax: $3.20')).toBeVisible();
    await expect(page.locator('text=Total: $43.18')).toBeVisible();

    // Verify payment info shows 'SauceCard #31337'
    await expect(page.locator('text=SauceCard #31337')).toBeVisible();

    // Verify shipping shows 'Free Pony Express Delivery!'
    await expect(page.locator('text=Free Pony Express Delivery!')).toBeVisible();

    // Click Finish button
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/.*checkout-complete\.html/);

    // Verify success confirmation page with message "Thank you for your order!"
    await expect(page.locator('text=Thank you for your order!')).toBeVisible();
    await expect(page.locator('text=Your order has been dispatched, and will arrive just as fast as the pony can get there!')).toBeVisible();
  });
});
