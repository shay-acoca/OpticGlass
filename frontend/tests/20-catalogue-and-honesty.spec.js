import { test, expect } from '@playwright/test';

// The API is cut off so every run uses the catalogue bundled with the site
// (70 frames: 40 sun, 30 optical): counts below come from that data file.
test.beforeEach(async ({ page }) => {
  await page.route('**/api/**', (route) => route.abort());
});

const count = (page) => page.getByTestId('catalog-count');

test.describe('Catalogue filters', () => {
  test('type, shape and search filter the real data and live in the URL', async ({ page }) => {
    await page.goto('/glasses');
    await expect(count(page)).toHaveText('70 frames');

    await page.getByTestId('type-sunglasses').click();
    await expect(count(page)).toHaveText('40 frames');
    await expect(page).toHaveURL(/type=sunglasses/);

    const round = page.getByTestId('shape-round');
    const n = Number((await round.innerText()).match(/\d+/)[0]);
    await round.click();
    await expect(count(page)).toHaveText(`${n} ${n === 1 ? 'frame' : 'frames'}`);
    await expect(page).toHaveURL(/shape=round/);

    await page.reload();
    await expect(count(page)).toHaveText(`${n} ${n === 1 ? 'frame' : 'frames'}`);

    await page.getByRole('button', { name: /Clear all/ }).first().click();
    await expect(count(page)).toHaveText('70 frames');

    await page.getByTestId('catalog-search').fill('Crystal Blend');
    await expect(count(page)).toHaveText('3 frames');
  });

  test('filters panel: gender, material, price and an empty state', async ({ page }) => {
    await page.goto('/glasses?type=optical');
    await expect(count(page)).toHaveText('30 frames');
    await page.getByTestId('catalog-filters-toggle').click();
    await page.getByTestId('material-Metal').click();
    const afterMaterial = Number((await count(page).innerText()).match(/\d+/)[0]);
    expect(afterMaterial).toBeGreaterThan(0);
    expect(afterMaterial).toBeLessThan(30);
    await page.getByTestId('price-max').fill('100');
    await expect(page.getByTestId('catalog-empty')).toBeVisible();
  });

  test('/sunglasses is locked to sun frames', async ({ page }) => {
    await page.goto('/sunglasses');
    await expect(count(page)).toHaveText('40 frames');
    await expect(page.getByTestId('type-optical')).toHaveCount(0);
  });

  test('sorting by price orders the grid', async ({ page }) => {
    await page.goto('/glasses?sort=price-asc');
    await expect(count(page)).toHaveText('70 frames');
    const prices = await page.locator('[data-testid="catalog-grid"] .text-xl.font-bold').allInnerTexts();
    const values = prices.slice(0, 6).map((t) => Number(t.replace(/\D/g, '')));
    expect([...values].sort((a, b) => a - b)).toEqual(values);
  });
});

test.describe('Honest demo content', () => {
  test('no invented ratings, reviews or partners', async ({ page }) => {
    await page.goto('/glasses');
    await expect(count(page)).toHaveText('70 frames');
    await expect(page.locator('body')).not.toContainText('★');

    await page.goto('/reviews');
    await expect(page.getByTestId('reviews-empty')).toContainText('No reviews yet');

    await page.goto('/faq');
    await expect(page.locator('body')).not.toContainText(/authori[sz]ed retailers for all/i);

    await page.goto('/about');
    await expect(page.locator('body')).not.toContainText('Satisfied Customers');
  });

  test('contact page has no fake phone, WhatsApp or address', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('body')).not.toContainText('+33');
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    await expect(page.locator('body')).toContainText('No phone line');
  });

  test('one guide button, scripted answers with working links', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('chat-open')).toHaveCount(1);
    await page.getByTestId('chat-open').click();
    await page.getByTestId('chat-topic-frames').click();
    await page.getByRole('link', { name: 'Optical frames' }).click();
    await expect(page).toHaveURL(/\/glasses\?type=optical/);
    await expect(count(page)).toHaveText('30 frames');
  });

  test('cart totals follow the pricing rules', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem(
        'cart',
        JSON.stringify([{ productId: 'prod_x', name: 'Test frame', brand: 'Orion', price: 200, quantity: 1, image: '' }]),
      );
    });
    await page.goto('/cart');
    await expect(page.locator('body')).toContainText('25 ₪');
    await page.getByPlaceholder(/code/i).fill('welcome20');
    await page.getByRole('button', { name: /apply/i }).click();
    await expect(page.locator('body')).toContainText('-40 ₪');
    await expect(page.locator('body')).toContainText('185 ₪');
  });
});

test.describe('Mobile layout', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const path of ['/', '/glasses', '/sunglasses', '/contact', '/about', '/faq', '/through-the-lens']) {
    test(`no horizontal overflow on ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForTimeout(800);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test('filters open as a bottom sheet and close', async ({ page }) => {
    await page.goto('/glasses');
    await page.getByTestId('catalog-filters-toggle').click();
    const sheet = page.getByTestId('catalog-filters');
    await expect(sheet).toBeVisible();
    const box = await sheet.boundingBox();
    expect(box.y + box.height).toBeGreaterThan(800);
    await page.getByRole('button', { name: /Show \d+ frames/ }).click();
    await expect(sheet).toBeHidden();
  });
});
