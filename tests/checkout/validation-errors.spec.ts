// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Flow - Validation Errors', () => {
  test('Empty First Name validation error', async ({ page }) => {
    // Login with standard_user / secret_sauce
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add 1 item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to checkout
    await page.goto('https://www.saucedemo.com/cart.html');
    await page.locator('[data-test="checkout"]').click();

    // Leave First Name empty, enter Last Name: 'Doe', Zip: '12345'
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');

    // Click Continue
    await page.locator('[data-test="continue"]').click();

    // Expect: Error message appears (check for error text containing 'required' or 'first name')
    await expect(page.locator('h3:has-text("Error: First Name is required")')).toBeVisible();
    
    // Expect: User remains on checkout form page
    expect(page.url()).toContain('checkout-step-one.html');
  });

  test('Empty Last Name validation error', async ({ page }) => {
    // Login with standard_user / secret_sauce
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add 1 item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to checkout
    await page.goto('https://www.saucedemo.com/cart.html');
    await page.locator('[data-test="checkout"]').click();

    // Enter First Name: 'John', leave Last Name empty, enter Zip: '12345'
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="postalCode"]').fill('12345');

    // Click Continue
    await page.locator('[data-test="continue"]').click();

    // Expect: Error message appears (check for error text containing 'required' or 'last name')
    await expect(page.locator('h3:has-text("Error: Last Name is required")')).toBeVisible();
    
    // Expect: User remains on checkout form page
    expect(page.url()).toContain('checkout-step-one.html');
  });

  test('Empty Zip Code validation error', async ({ page }) => {
    // Login with standard_user / secret_sauce
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add 1 item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to checkout
    await page.goto('https://www.saucedemo.com/cart.html');
    await page.locator('[data-test="checkout"]').click();

    // Enter First Name: 'John', Last Name: 'Doe', leave Zip empty
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');

    // Click Continue
    await page.locator('[data-test="continue"]').click();

    // Expect: Error message appears (check for error text containing 'required' or 'postal')
    await expect(page.locator('h3:has-text("Error: Postal Code is required")')).toBeVisible();
    
    // Expect: User remains on checkout form page
    expect(page.url()).toContain('checkout-step-one.html');
  });
});
