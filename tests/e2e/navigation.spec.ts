import { expect, test, type Page } from '@playwright/test';

const CORE_ROUTES = [
  '/',
  '/work/abaplay',
  '/work/luminipsi',
  '/systems/billing-and-ai',
  '/about',
  '/resume',
  '/en',
  '/en/work/abaplay',
] as const;

const IMAGE_AUDIT_ROUTES = ['/', '/work/abaplay', '/work/luminipsi', '/about'] as const;

const FORBIDDEN_FACT_ROUTES = ['/', '/about', '/resume'] as const;

const FORBIDDEN_STRINGS = [
  '4 clínicas pagantes',
  'San Paolo',
  'pgvector',
  '2FA',
  'Kubernetes',
  'fase de validação',
] as const;

async function scrollAndLoadAllImages(page: Page) {
  let y = 0;
  for (let i = 0; i < 40; i += 1) {
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: 'instant' }), y);
    await page.waitForTimeout(120);
    if (y >= totalHeight) break;
    y += 500;
  }

  // Ensure every individual <img> is scrolled into view to trigger loading="lazy"
  const imgCount = await page.locator('img').count();
  for (let i = 0; i < imgCount; i += 1) {
    const img = page.locator('img').nth(i);
    if (await img.isVisible()) {
      await img.scrollIntoViewIfNeeded();
      await page
        .waitForFunction(
          (el) => {
            const node = el as HTMLImageElement;
            return node.complete && node.naturalWidth > 0;
          },
          await img.elementHandle(),
          { timeout: 5000 },
        )
        .catch(() => {
          // Let final assertion report exact broken image src/state
        });
    }
  }

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(150);
}

test.describe('Route Integrity, Media, Forbidden Facts & Overflow', () => {
  for (const route of CORE_ROUTES) {
    test(`loads ${route} cleanly with zero console/page/HTTP errors and no horizontal overflow`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedResponses: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });
      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });
      page.on('response', (res) => {
        if (res.status() >= 400) {
          failedResponses.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.goto(route, { waitUntil: 'networkidle' });
      await page.waitForSelector('main h1', { state: 'visible' });
      await page.evaluate(() => document.fonts.ready);

      // Verify no horizontal overflow at current viewport (desktop 1440x900 or mobile 390x844)
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        overflow.scrollWidth,
        `Horizontal overflow detected on ${route}: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`,
      ).toBeLessThanOrEqual(overflow.innerWidth + 1);

      expect(consoleErrors, `console.error on ${route}`).toEqual([]);
      expect(pageErrors, `pageerror on ${route}`).toEqual([]);
      expect(failedResponses, `HTTP >= 400 responses on ${route}`).toEqual([]);
    });
  }

  test('redirects legacy /systems/asaas-billing to /systems/billing-and-ai cleanly', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.goto('/systems/asaas-billing', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/systems\/billing-and-ai(#asaas-billing)?$/);
    await expect(page.locator('#asaas-billing')).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  for (const route of IMAGE_AUDIT_ROUTES) {
    test(`verifies every visible image loads cleanly on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'networkidle' });
      await page.waitForSelector('main h1', { state: 'visible' });

      // Trigger lazy-loaded images across the entire document
      await scrollAndLoadAllImages(page);
      await page.waitForLoadState('networkidle');

      // Wait briefly for image decoding
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.all(
          imgs.map((img) => {
            if (img.complete) return Promise.resolve();
            return new Promise<void>((resolve) => {
              img.addEventListener('load', () => resolve(), { once: true });
              img.addEventListener('error', () => resolve(), { once: true });
              window.setTimeout(resolve, 4000);
            });
          }),
        );
      });

      const imageReport = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs
          .filter((img) => {
            const style = window.getComputedStyle(img);
            const rect = img.getBoundingClientRect();
            return (
              style.display !== 'none' &&
              style.visibility !== 'hidden' &&
              (rect.width > 0 || rect.height > 0)
            );
          })
          .map((img) => ({
            src: img.getAttribute('src') ?? '',
            complete: img.complete,
            naturalWidth: img.naturalWidth,
          }));
      });

      expect(imageReport.length, `Expected at least one visible <img> on ${route}`).toBeGreaterThan(
        0,
      );

      const broken = imageReport.filter((img) => !img.complete || img.naturalWidth === 0);
      expect(broken, `Broken images on ${route}: ${JSON.stringify(broken)}`).toEqual([]);
    });
  }

  for (const route of FORBIDDEN_FACT_ROUTES) {
    test(`verifies zero forbidden/stale facts appear on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'networkidle' });
      await page.waitForSelector('main h1', { state: 'visible' });

      const bodyText = await page.evaluate(() => document.body.innerText);
      const lowerBody = bodyText.toLowerCase();

      for (const forbidden of FORBIDDEN_STRINGS) {
        expect(
          lowerBody.includes(forbidden.toLowerCase()),
          `Forbidden stale fact "${forbidden}" found on ${route}`,
        ).toBe(false);
      }
    });
  }
});
