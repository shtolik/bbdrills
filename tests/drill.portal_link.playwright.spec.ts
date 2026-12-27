import { test, expect } from '@playwright/test';

const BASE = 'http://127.0.0.1:8000/site/';

test('?lang= sets the language of a drill link and is remembered', async ({ page }) => {
  await page.goto(BASE + 'drill.html?id=a-skip&lang=fi');
  await expect(page.locator('.single-title')).toHaveText('A-skip / Polvivedo');
  await page.goto(BASE + 'drill.html?id=hip-airplane');
  await expect(page.locator('.single-title')).toHaveText('Lonkan lentokone');
  await page.goto(BASE + 'drill.html?id=hip-airplane&lang=xx');
  await expect(page.locator('.single-title')).toHaveText('Lonkan lentokone');
});

test('an unknown id says so instead of showing an empty page', async ({ page }) => {
  await page.goto(BASE + 'drill.html?id=no-such-drill');
  await expect(page.getByRole('alert')).toHaveText('Drill not found.');
  await expect(page.getByRole('link', { name: 'All drills' })).toHaveAttribute(
    'href',
    'index.html'
  );
  await expect(page.locator('.card')).toHaveCount(0);
});

test('?from=portal hides the set buttons, also after going to the list', async ({ page }) => {
  await page.goto(BASE + 'drill.html?id=a-skip');
  await expect(page.locator('.btn-mark')).toHaveCount(1);
  await page.goto(BASE + 'drill.html?id=a-skip&from=portal');
  await expect(page.locator('.single-title')).toBeVisible();
  await expect(page.locator('.btn-mark')).toHaveCount(0);
  await page.locator('#drill-next').click();
  await expect(page.locator('.btn-mark')).toHaveCount(0);
  await page.locator('.single-back').click();
  await expect(page.locator('.card').first()).toBeVisible();
  await expect(page.locator('.btn-mark')).toHaveCount(0);
});
