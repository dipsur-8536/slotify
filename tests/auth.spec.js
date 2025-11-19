import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('http://localhost:5173/login'); // Assuming frontend port

    // Click to show signup
    await page.click('text=Create one');

    // Fill form
    await page.fill('input[placeholder="Full Name"]', 'Test User');
    await page.fill('input[placeholder="Email"]', 'test@example.com');
    await page.fill('input[placeholder="Password"]', 'password123');

    // Submit
    await page.click('button[type="submit"]');

    // Wait for redirect or success
    await page.waitForURL('http://localhost:5173/');

    // Check token in localStorage
    const token = await page.evaluate(() => localStorage.getItem('token'));
    expect(token).toBeTruthy();
  });

  test('should login with valid credentials', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    // Fill form
    await page.fill('input[placeholder="Email"]', 'test@example.com');
    await page.fill('input[placeholder="Password"]', 'password123');

    // Submit
    await page.click('button[type="submit"]');

    // Wait for redirect
    await page.waitForURL('http://localhost:5173/');

    // Check token
    const token = await page.evaluate(() => localStorage.getItem('token'));
    expect(token).toBeTruthy();
  });

  test('should fail login with invalid credentials', async ({ page }) => {
    await page.goto('http://localhost:5173/login');

    // Fill form
    await page.fill('input[placeholder="Email"]', 'test@example.com');
    await page.fill('input[placeholder="Password"]', 'wrongpassword');

    // Submit
    await page.click('button[type="submit"]');

    // Check error message
    await expect(page.locator('.error-message')).toContainText('Invalid credentials');
  });
});