import { test, expect } from '@playwright/test';
test('installation : Playwright ouvre un navigateur', async ({ page }) => {
    await page.setContent('<h1>Playwright fonctionne</h1>');
    await expect(page.getByRole('heading')).toHaveText('Playwright fonctionne');
});