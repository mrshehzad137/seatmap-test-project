import { test, expect } from '@playwright/test';

test.describe('App Basic Flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for loading to finish
    await expect(page.locator('.app--loading')).not.toBeVisible({ timeout: 10000 });
  });

  test('toggles theme', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /toggle theme/i });
    
    // Default is dark
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    
    // Switch to light
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    
    // Switch back to dark
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('selects and deselects seats', async ({ page }) => {
    // Wait for at least one available seat
    const availableSeat = page.locator('.seat--available').first();
    await expect(availableSeat).toBeVisible();
    
    await availableSeat.click();
    
    // Check summary update
    await expect(page.getByText('Selected Seats (1/8)')).toBeVisible();
    
    // Deselect
    await availableSeat.click();
    await expect(page.getByText('No seats selected')).toBeVisible();
  });
  
  test('clears selection', async ({ page }) => {
    const availableSeats = page.locator('.seat--available');
    await expect(availableSeats.first()).toBeVisible();
    
    // Select 2 seats
    await availableSeats.nth(0).click();
    await availableSeats.nth(1).click();
    
    await expect(page.getByText('Selected Seats (2/8)')).toBeVisible();
    
    const clearBtn = page.getByRole('button', { name: 'Clear All' });
    await clearBtn.click();
    
    await expect(page.getByText('No seats selected')).toBeVisible();
  });
});
