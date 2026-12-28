import { test, expect } from '@playwright/test';

test('UX case studies are accessible from the project list', async ({ page }) => {
  await page.goto('/projects');
  await page.getByRole('link', { name: 'Explore UX case studies' }).click();
  await expect(page).toHaveURL(/\/ux-portfolio$/);
  const cards = page.getByRole('link', { name: /Explore case study/ });
  await expect(page.getByText('UX case studies', { exact: true }).first()).toBeVisible();
  expect(await cards.count()).toBeLessThanOrEqual(8);
  if (await cards.count()) {
    await cards.first().click();
    await expect(page.locator('article h1')).toBeVisible();
    await page.getByRole('link', { name: /Explore more case studies/ }).click();
    await expect(page).toHaveURL(/\/ux-portfolio$/);
  }
});

test('editing requires an admin session', async ({ page, request }) => {
  await page.goto('/admin/ux-portfolio');
  await expect(page).toHaveURL(/\/admin\/login/);
  for (const method of ['POST', 'PUT']) {
    const response = await request.fetch('/api/admin/ux-portfolio', { method, data: {} });
    expect(response.status()).toBe(401);
  }
});
