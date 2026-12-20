// The app works offline after the first visit: the service worker precaches the page,
// scripts, fonts and Quran text, so a reload with no connection still opens the maker.
const { test, expect } = require('@playwright/test');
// the settings are in tabs (الآيات / الصوت / المظهر / النص): open the one a control is on
const sec = (page, name) => expect(async () => {
  const tab = page.locator('#vmTab-' + name);
  if ((await tab.getAttribute('aria-selected')) !== 'true') await tab.click({ timeout: 2000 });
  await expect(tab).toHaveAttribute('aria-selected', 'true', { timeout: 500 });
}).toPass({ timeout: 15000 });

const BASE_URL = 'http://localhost:8080';

test('after the first visit the page opens with no connection', async ({ page, context }) => {
  await page.route(url => !url.href.startsWith(BASE_URL), route => route.abort());
  await page.goto(`${BASE_URL}/pages/video-maker.html`, { waitUntil: 'load' });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(async () => (await caches.keys()).length)).toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(async () => {
    // the app's cache, whatever its version (sw.js VERSION), not the recitations' one
    const name = (await caches.keys()).find(k => /^zad-video-maker-shell-v\d+$/.test(k));
    if (!name) return false;
    const c = await caches.open(name);
    return !!(await c.match('/data/quran.json')) && !!(await c.match('/js/video-maker-long.js'));
  })).toBe(true);

  await context.setOffline(true);
  await page.reload({ waitUntil: 'load' });
  await expect(page.locator('#vmSurahLabel')).not.toBeEmpty({ timeout: 20000 });
  await expect(page.locator('#vmModeTabs [data-mode="long"]')).toBeVisible();
  await page.locator('#vmModeTabs [data-mode="long"]').click();
  await sec(page, 'look');
  await expect(page.locator('#vmTemplates .tpl-thumb')).toHaveCount(14);
});

test('Zad only cleans old standalone shells and keeps saved content and sibling caches', async ({ page }) => {
  // Seed before the worker registers, including an ambiguous legacy shell.
  await page.goto('/manifest.json');
  await page.evaluate(async () => {
    for (const name of ['zad-video-maker-shell-v1', 'qvm-v18', 'qvm-audio-v1',
      'quran-offline-translations-v1', 'math-shell-v1', 'dcas-cpg-v5.1']) {
      const cache = await caches.open(name);
      await cache.put('/test-cache-marker', new Response(name));
    }
  });
  await page.goto('/pages/video-maker.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  const deleted = await page.evaluate(async () => !(await caches.keys()).includes('zad-video-maker-shell-v1'));
  expect(deleted).toBe(true);
  const contents = await page.evaluate(async () => {
    const names = ['qvm-v18', 'qvm-audio-v1', 'quran-offline-translations-v1', 'math-shell-v1', 'dcas-cpg-v5.1'];
    return Promise.all(names.map(async name => {
      const cache = await caches.open(name);
      return (await cache.match('/test-cache-marker'))?.text();
    }));
  });
  expect(contents).toEqual(['qvm-v18', 'qvm-audio-v1', 'quran-offline-translations-v1', 'math-shell-v1', 'dcas-cpg-v5.1']);
});

test('privacy is accessible from Settings without leaving the standalone app', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#vmSurahLabel')).not.toBeEmpty();
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://solimananas.github.io/Zad/pages/video-maker.html');
  await page.locator('#vmSettingsBtn').click();
  await page.locator('#vmPrivacy').click();
  await expect(page).toHaveURL(/\/privacy\.html$/);
  await expect(page.locator('#en-title')).toHaveText('Privacy policy for Zad Ayah Video Maker');
});
