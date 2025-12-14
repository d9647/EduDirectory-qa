import { test, expect } from '@playwright/test';

test.describe('Basic Search Functionality', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Start Browsing' }).click();
    await page.getByRole('button', { name: 'Browse Services' }).click();
  });

  test('should perform a basic search query', async ({ page }) => {
    await page.getByRole('textbox', {name: 'Search providers, subjects...',}).click();
    await page.getByRole('textbox', {name: 'Search providers, subjects...',}).fill('yang');

    // Assert result appears in the table
    const result = page.getByRole('table').getByText('Yang Fan Academy', { exact: false });
    await expect(result).toBeVisible({ timeout: 10000 });
  });

  test.skip('should display search results after query', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('college');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');

    const results = page.locator('[class*="result"], [class*="listing"], article, li').first();
    await expect(results).toBeVisible({ timeout: 10000 });
  });

  test.skip('should handle empty search gracefully', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toBeTruthy();
  });

  test.skip('should handle special characters in search', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    await searchInput.fill('school & education');
    await searchInput.press('Enter');
    await page.waitForLoadState('networkidle');
    expect(page.url()).toBeTruthy();
  });

  test.skip('should update results when search term changes', async ({ page }) => {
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
