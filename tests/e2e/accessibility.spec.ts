import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const A11Y_ROUTES = [
  '/',
  '/work/abaplay',
  '/work/luminipsi',
  '/systems/billing-and-ai',
  '/about',
  '/resume',
] as const;

const THEMES = ['dark', 'light'] as const;

async function revealAllSections(page: Page) {
  let y = 0;
  for (let i = 0; i < 40; i += 1) {
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: 'instant' }), y);
    await page.waitForTimeout(120);
    if (y >= totalHeight) break;
    y += 550;
  }
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
  );
  await page.waitForTimeout(250);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(550);
}

test.describe('WCAG 2.1 AA Accessibility Audits (Dark & Light Themes)', () => {
  for (const theme of THEMES) {
    for (const route of A11Y_ROUTES) {
      test(`zero critical/serious axe violations on ${route} (${theme} theme)`, async ({
        page,
      }) => {
        await page.addInitScript((selectedTheme) => {
          window.localStorage.setItem('gg-theme', selectedTheme);
        }, theme);

        await page.goto(route, { waitUntil: 'networkidle' });
        await page.waitForSelector('main h1', { state: 'visible' });
        await page.evaluate(() => document.fonts.ready);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        // Scroll through page so all Reveal animations reach final opacity=1 for accurate contrast checks
        await revealAllSections(page);

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
          .analyze();

        const blockingViolations = results.violations.filter(
          (v) => v.impact === 'critical' || v.impact === 'serious',
        );

        const summary = blockingViolations
          .map(
            (v) =>
              `[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} node(s): ${v.nodes
                .slice(0, 3)
                .map((n) => n.target.join(' '))
                .join(', ')})`,
          )
          .join('\n');

        expect(
          blockingViolations,
          `Axe violations on ${route} (${theme}):\n${summary}`,
        ).toEqual([]);
      });
    }
  }

  test('prefers-reduced-motion: reduce leaves zero sections or headings stuck at opacity 0 on /', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForSelector('main h1', { state: 'visible' });

    await revealAllSections(page);

    const invisibleElements = await page.evaluate(() => {
      const main = document.querySelector('main');
      if (!main) return ['<main> not found'];

      const targets = Array.from(main.querySelectorAll('section, h1, h2, h3'));
      const stuck: string[] = [];

      for (const el of targets) {
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        if (el.classList.contains('sr-only')) continue;

        // Check both the element itself and any ancestor inside <main>
        let current: HTMLElement | null = el as HTMLElement;
        while (current && current !== main) {
          const opacity = parseFloat(window.getComputedStyle(current).opacity);
          if (opacity === 0) {
            const label =
              (el.textContent ?? '').trim().slice(0, 60) ||
              el.getAttribute('id') ||
              el.tagName.toLowerCase();
            stuck.push(`${el.tagName.toLowerCase()}("${label}") blocked by ${current.tagName.toLowerCase()} opacity=0`);
            break;
          }
          current = current.parentElement;
        }
      }

      return stuck;
    });

    expect(
      invisibleElements,
      `Elements stuck at opacity 0 under reducedMotion:\n${invisibleElements.join('\n')}`,
    ).toEqual([]);
  });
});
