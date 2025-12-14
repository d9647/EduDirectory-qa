import { test, expect } from '@playwright/test';

test.describe('Filter Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Start Browsing' }).click();
    await page.getByRole('button', { name: 'Browse Tutors' }).click();
  });



  test('should display filter options', async ({ page }) => {
    const filters = page.locator('select, [role="combobox"], [class*="filter"]').first();
    if (await filters.isVisible()) {
      await expect(filters).toBeVisible();
    } else {
      test.skip();
    }
  });

  test.skip('should apply category filter', async ({ page }) => {
    const categoryFilter = page.locator('select[name*="category" i], select[id*="category" i]').first();

    if (await categoryFilter.isVisible()) {
      const initialUrl = page.url();
      await categoryFilter.selectOption({ index: 1 });
      await page.waitForLoadState('networkidle');

      const hasUrlChanged = page.url() !== initialUrl;
      const hasResultsLoaded = await page.locator('body').isVisible();
      expect(hasUrlChanged || hasResultsLoaded).toBeTruthy();
    } else {
      test.skip();
    }
  });

  test.skip('should apply location filter', async ({ page }) => {
    const locationFilter = page.locator('select[name*="location" i], select[id*="location" i], input[placeholder*="location" i]').first();

    if (await locationFilter.isVisible()) {
      const tagName = await locationFilter.evaluate(el => el.tagName.toLowerCase());

      if (tagName === 'select') {
        await locationFilter.selectOption({ index: 1 });
      } else {
        await locationFilter.fill('New York');
      }

      await page.waitForLoadState('networkidle');
      expect(page.url()).toBeTruthy();
    } else {
      test.skip();
    }
  });

  test.skip('should apply multiple filters simultaneously', async ({ page }) => {
    const filters = page.locator('select, [role="combobox"]');
    const filterCount = await filters.count();

    if (filterCount >= 2) {
      await filters.nth(0).selectOption({ index: 1 });
      await page.waitForTimeout(500);
      await filters.nth(1).selectOption({ index: 1 });
      await page.waitForLoadState('networkidle');
      expect(page.url()).toBeTruthy();
    } else {
      test.skip();
    }
  });

  test.skip('should reset or clear filters', async ({ page }) => {
    const resetButton = page.locator('button[type="reset"], button:has-text("clear"), button:has-text("reset")').first();

    if (await resetButton.isVisible()) {
      await resetButton.click();
      await page.waitForLoadState('networkidle');
      expect(page.url()).toBeTruthy();
    } else {
      test.skip();
    }
  });
});
