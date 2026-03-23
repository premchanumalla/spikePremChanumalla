const { test, expect } = require('@playwright/test');
 
test('page loads with a heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Player Status Board' })).toBeVisible();
});
 
test('player appears on board after entering name and setting status', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Your name').fill('Youssef');
  await page.getByRole('button', { name: 'Ready' }).click();
  await expect(page.getByText('Youssef — Ready')).toBeVisible();
});
