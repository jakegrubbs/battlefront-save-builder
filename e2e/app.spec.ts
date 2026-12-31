import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('loads without contacting another server', async ({ page, baseURL }) => {
  const origin = new URL(baseURL ?? '').origin;
  const outside: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) outside.push(request.url());
  });

  await page.goto('./');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(outside).toEqual([]);
});

test('the security policy blocks requests', async ({ page }) => {
  await page.goto('./');

  const sent = await page.evaluate(() => fetch('./icon.svg').then(() => true, () => false));

  expect(sent).toBe(false);
});

test('has no detectable accessibility problems and fits the screen', async ({ page }) => {
  await page.goto('./');

  const { violations } = await new AxeBuilder({ page }).analyze();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );

  expect(violations).toEqual([]);
  expect(overflow).toBe(0);
});
