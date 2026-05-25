// spec: specs/saucedemo-checkout-test-plan.md
// Application: SauceDemo
// URL: https://www.saucedemo.com

import { test, expect } from '@playwright/test';

test.describe('Cart Management & Navigation', () => {
  test('Add multiple items to cart and verify count', async ({ page }) => {
    // Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // Login with standard_user / secret_sauce
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Expect: Cart badge shows '1'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');

    // Add Sauce Labs Bike Light to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Expect: Cart badge shows '2'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');

    // Add Sauce Labs Bolt T-Shirt to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    // Expect: Cart badge shows '3'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('3');

    // Navigate to cart page
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Expect: All 3 items are visible in cart
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-0-title-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-1-title-link"]')).toBeVisible();
  });

  test('Remove item from cart', async ({ page }) => {
    // Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // Login with standard_user / secret_sauce
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Add Sauce Labs Bike Light to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Expect: Cart badge shows '2'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');

    // Navigate to cart page
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Click Remove button on Backpack
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    // Expect: Cart badge shows '1'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');

    // Expect: Only Bike Light remains in cart
    await expect(page.locator('[data-test="item-0-title-link"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).not.toBeVisible();
  });

  test('Continue Shopping button navigation', async ({ page }) => {
    // Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // Login with standard_user / secret_sauce
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to cart page
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Click 'Continue Shopping' button
    await page.locator('[data-test="continue-shopping"]').click();

    // Expect: User returns to inventory page
    await expect(page).toHaveURL(/.*inventory.html/);

    // Expect: Cart badge still shows item count
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');

    // Add another item
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Expect: Cart badge shows '2'
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');
  });

  test('View cart after adding items', async ({ page }) => {
    // Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // Login with standard_user / secret_sauce
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Add Sauce Labs Bike Light to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Navigate to cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Expect: Backpack shown with price $29.99
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await expect(page.getByText('$29.99')).toBeVisible();

    // Expect: Bike Light shown with price $9.99
    await expect(page.locator('[data-test="item-0-title-link"]')).toBeVisible();
    await expect(page.getByText('$9.99')).toBeVisible();

    // Expect: Items are in the cart container
    const cartContainer = page.locator('[data-test="cart-contents-container"]');
    await expect(cartContainer).toContainText('Sauce Labs Backpack');
    await expect(cartContainer).toContainText('Sauce Labs Bike Light');
  });
});
