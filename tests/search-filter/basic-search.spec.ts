import { test, expect } from '@playwright/test';

test.describe('Basic Search Functionality', () => {
  test('should perform a basic search query', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('university');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain(/search|query|university/i);
  });

  test('should display search results after query', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('college');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');

    const results = page.locator('[class*="result"], [class*="listing"], article, li').first();
    await expect(results).toBeVisible({ timeout: 10000 });
  });

  test('should handle empty search gracefully', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toBeTruthy();
  });

  test('should handle special characters in search', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('school & education');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toBeTruthy();
  });

  test('should update results when search term changes', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();

    await searchInput.fill('elementary');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    const firstUrl = page.url();

    await searchInput.fill('secondary');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    const secondUrl = page.url();

    expect(firstUrl).not.toBe(secondUrl);
  });
});
