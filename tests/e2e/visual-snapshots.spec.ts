import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const screenshotDir = process.env.SCREENSHOT_DIR || 'test-results/screenshots';
const fullPageDir = path.join(screenshotDir, 'fullpage');

fs.mkdirSync(screenshotDir, { recursive: true });
fs.mkdirSync(fullPageDir, { recursive: true });

async function waitForVisualStability(page: Page) {
  await page.waitForSelector('main h1', { state: 'visible' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
      const rect = img.getBoundingClientRect();
      return rect.top < window.innerHeight * 1.5 && rect.bottom > -200;
    });
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
          window.setTimeout(resolve, 3500);
        });
      }),
    );
  });
  await page.waitForTimeout(550);
}

async function setThemeBeforeLoad(page: Page, theme: 'dark' | 'light') {
  await page.addInitScript((selectedTheme) => {
    window.localStorage.setItem('gg-theme', selectedTheme);
    window.localStorage.setItem('gg-locale', 'pt');
  }, theme);
}

test.describe('Visual Audit Screenshots', () => {
  test('01-home-dark-desktop & fullpage/home-dark-full', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.screenshot({
      path: path.join(screenshotDir, '01-home-dark-desktop.png'),
      fullPage: false,
    });

    // Scroll through entire page with instant behavior so smooth-scroll/Lenis never skips bottom reveals
    let y = 0;
    for (let i = 0; i < 45; i += 1) {
      const totalHeight = await page.evaluate(() => document.body.scrollHeight);
      await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: 'instant' }), y);
      await page.waitForTimeout(180);
      if (y >= totalHeight) break;
      y += 500;
    }
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
    );
    await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(700);

    await page.screenshot({
      path: path.join(fullPageDir, 'home-dark-full.png'),
      fullPage: true,
    });
  });

  test('02-home-light-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'light');
    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.screenshot({
      path: path.join(screenshotDir, '02-home-light-desktop.png'),
      fullPage: false,
    });
  });

  test('03-home-command-palette', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: /Menu de comandos|Command palette/i });
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(300);

    await page.screenshot({
      path: path.join(screenshotDir, '03-home-command-palette.png'),
      fullPage: false,
    });
  });

  test('04-home-labs-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    const labsSection = page.locator('#labs');
    await labsSection.scrollIntoViewIfNeeded();
    await page.evaluate(() => {
      const el = document.getElementById('labs');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      }
    });
    await page.waitForTimeout(700);

    await page.screenshot({
      path: path.join(screenshotDir, '04-home-labs-desktop.png'),
      fullPage: false,
    });
  });

  test('05-case-abaplay-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/work/abaplay', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.screenshot({
      path: path.join(screenshotDir, '05-case-abaplay-desktop.png'),
      fullPage: false,
    });
  });

  test('06-case-luminipsi-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/work/luminipsi', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.screenshot({
      path: path.join(screenshotDir, '06-case-luminipsi-desktop.png'),
      fullPage: false,
    });
  });

  test('07-systems-deep-dive-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/systems/billing-and-ai', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.screenshot({
      path: path.join(screenshotDir, '07-systems-deep-dive-desktop.png'),
      fullPage: false,
    });
  });

  test('08-about-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/about', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.screenshot({
      path: path.join(screenshotDir, '08-about-desktop.png'),
      fullPage: false,
    });
  });

  test('09-resume-desktop', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop snapshot runs in desktop project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/resume', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.screenshot({
      path: path.join(screenshotDir, '09-resume-desktop.png'),
      fullPage: false,
    });
  });

  test('10-home-mobile-dark', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'Mobile snapshot runs in mobile project');

    await setThemeBeforeLoad(page, 'dark');
    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForVisualStability(page);

    await page.screenshot({
      path: path.join(screenshotDir, '10-home-mobile-dark.png'),
      fullPage: false,
    });
  });
});
