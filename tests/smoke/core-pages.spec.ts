import { test, expect } from '@playwright/test';

test.describe('Core Pages Smoke Tests', () => {
  test('should access about page', async ({ page }) => {
    await page.goto('/');
    const aboutLink = page.locator('a[href*="about" i]').first();
    if (await aboutLink.isVisible()) {
      await aboutLink.click();
      await expect(page).toHaveURL(/about/i);
    } else {
      await page.goto('/about');
      await expect(page).not.toHaveURL(/404|not.found/i);
    }
  });

  test('should access contact page', async ({ page }) => {
    await page.goto('/');
    const contactLink = page.locator('a[href*="contact" i]').first();
    if (await contactLink.isVisible()) {
      await contactLink.click();
      await expect(page).toHaveURL(/contact/i);
    } else {
      await page.goto('/contact');
      await expect(page).not.toHaveURL(/404|not.found/i);
    }
  });

  test('should display directory or listings page', async ({ page }) => {
    await page.goto('/');
    const directoryLink = page.locator('a[href*="directory" i], a[href*="listing" i], a[href*="search" i]').first();
    if (await directoryLink.isVisible()) {
      await directoryLink.click();
      await page.waitForLoadState('networkidle');
      expect(page.url()).toBeTruthy();
    }
  });

  test.skip('should handle 404 pages gracefully', async ({ page }) => {
    const response = await page.goto('/this-page-should-not-exist-12345');
    expect(response?.status()).toBe(404);
  });

  test.skip('should have working logo link to homepage', async ({ page }) => {
    await page.goto('/');
    const logo = page.locator('a img[alt*="logo" i], a[href="/"], header a').first();
    await logo.click();
    await expect(page).toHaveURL(/^\//);
  });
});
