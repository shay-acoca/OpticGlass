import { test, expect } from '@playwright/test';
import { products } from '../src/shared/data/products.js';

// The API is cut off so every run uses the catalogue bundled with the site:
// the expected counts are computed from that same data file.
const ALL = products.length;
const SUN = products.filter((p) => p.category === 'sunglasses').length;
const OPT = ALL - SUN;
const frames = (n) => `${n} ${n === 1 ? 'frame' : 'frames'}`;
test.beforeEach(async ({ page }) => {
  await page.route('**/api/**', (route) => route.abort());
});

const count = (page) => page.getByTestId('catalog-count');

test.describe('Catalogue filters', () => {
  test('type, shape and search filter the real data and live in the URL', async ({ page }) => {
    await page.goto('/glasses');
    await expect(count(page)).toHaveText(frames(ALL));

    await page.getByTestId('type-sunglasses').click();
    await expect(count(page)).toHaveText(frames(SUN));
    await expect(page).toHaveURL(/type=sunglasses/);

    const round = page.getByTestId('shape-round');
    const n = Number((await round.innerText()).match(/\d+/)[0]);
    await round.click();
    await expect(count(page)).toHaveText(`${n} ${n === 1 ? 'frame' : 'frames'}`);
    await expect(page).toHaveURL(/shape=round/);

    await page.reload();
    await expect(count(page)).toHaveText(`${n} ${n === 1 ? 'frame' : 'frames'}`);

    await page.getByRole('button', { name: /Clear all/ }).first().click();
    await expect(count(page)).toHaveText(frames(ALL));

    await page.getByTestId('catalog-search').fill('Wayfarer');
    await expect(count(page)).toHaveText(frames(products.filter((p) => p.name.includes('Wayfarer')).length));
  });

  test('filters panel: gender, material, price and an empty state', async ({ page }) => {
    await page.goto('/glasses?type=optical');
    await expect(count(page)).toHaveText(frames(OPT));
    await page.getByTestId('catalog-filters-toggle').click();
    await page.getByTestId('material-Metal').click();
    const afterMaterial = Number((await count(page).innerText()).match(/\d+/)[0]);
    expect(afterMaterial).toBeGreaterThan(0);
    expect(afterMaterial).toBeLessThan(OPT);
    await page.getByTestId('price-max').fill('100');
    await expect(page.getByTestId('catalog-empty')).toBeVisible();
  });

  test('/sunglasses is locked to sun frames', async ({ page }) => {
    await page.goto('/sunglasses');
    await expect(count(page)).toHaveText(frames(SUN));
    await expect(page.getByTestId('type-optical')).toHaveCount(0);
  });

  test('sorting by price orders the grid', async ({ page }) => {
    await page.goto('/glasses?sort=price-asc');
    await expect(count(page)).toHaveText(frames(ALL));
    const prices = await page.locator('[data-testid="catalog-grid"] .text-xl.font-bold').allInnerTexts();
    const values = prices.slice(0, 6).map((t) => Number(t.replace(/\D/g, '')));
    expect([...values].sort((a, b) => a - b)).toEqual(values);
  });
});

test.describe('Honest demo content', () => {
  test('each product names its photographer and is not presented as official', async ({ page }) => {
    await page.goto(`/glasses/${products[0]._id}`);
    await expect(page.getByTestId('photo-credit')).toContainText(products[0].photo.author);
    await expect(page.getByTestId('brand-note')).toContainText('not');
    await expect(page.getByTestId('brand-note')).toContainText('affiliated');
    await page.goto('/credits');
    await expect(page.getByTestId('credits-list').locator('li')).toHaveCount(new Set(products.flatMap((p) => p.images)).size);
  });

  test('the 3D collection names the frame in front and links to it', async ({ page }) => {
    await page.goto('/');
    const box = await page.evaluate(() => {
      const s = document.querySelector('[data-testid=collection-3d]');
      return { top: s.getBoundingClientRect().top + window.scrollY, h: s.offsetHeight, vh: window.innerHeight };
    });
    await page.evaluate((y) => window.scrollTo(0, y), box.top + 0.4 * (box.h - box.vh));
    await page.waitForTimeout(1500); // let the ring settle
    const front = page.getByTestId('collection-front');
    await expect(front).toBeVisible();
    // Read name and link together: the ring keeps turning if the page scrolls.
    const { name, href } = await front.evaluate((a) => ({ name: a.textContent.trim(), href: a.getAttribute('href') }));
    const product = products.find((p) => p.name === name);
    expect(product).toBeTruthy();
    expect(href).toBe(`/glasses/${product._id}`);
    await page.goto(href);
    await expect(page.locator('h1')).toHaveText(name);
  });

  test('no invented ratings, reviews or partners', async ({ page }) => {
    await page.goto('/glasses');
    await expect(count(page)).toHaveText(frames(ALL));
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
    await expect(count(page)).toHaveText(frames(OPT));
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
