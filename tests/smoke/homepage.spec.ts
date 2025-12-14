import { test, expect } from '@playwright/test';

test.describe('Homepage Smoke Tests', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/EduYellowPages|Education/i);
  });

  test('should display main navigation elements', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('nav, header');
    await expect(nav).toBeVisible();
  });

  test.skip('should have search functionality visible', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await expect(searchInput).toBeVisible();
  });

  test('should display footer with essential links', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('should respond within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    const loadTime = Date.now() - startTime;
    expect(loadTime).toBeLessThan(5000);
  });
});
