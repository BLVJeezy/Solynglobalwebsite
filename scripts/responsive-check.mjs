/**
 * §47 — responsive contract check.
 *
 * Loads every key page at each breakpoint the specification names and asserts:
 *   1. no horizontal overflow (documentElement.scrollWidth <= clientWidth)
 *   2. no interactive control below the 24px WCAG 2.5.8 minimum on touch widths
 *
 * Requires the production server running on :3000 —
 *   npm run build && npm run start
 * then:
 *   node scripts/responsive-check.mjs
 *
 * Uses the sandbox's pre-installed Chromium. Change executablePath if yours
 * lives elsewhere, or drop the option to use Playwright's own download.
 */
import { chromium } from 'playwright';

const WIDTHS = [375, 390, 430, 768, 1024, 1280, 1440, 1920];
const PAGES = ['/', '/webdesign-tongeren', '/seo-bureau', '/bedrijf-zoeken', '/loodgieter/tongeren', '/aanvraag', '/leads', '/portfolio'];

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
let problems = [];
let consoleErrors = [];

for (const path of PAGES) {
  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') consoleErrors.push(`${path} @${width}: ${m.text().slice(0,120)}`); });
    page.on('pageerror', e => consoleErrors.push(`${path} @${width}: PAGEERROR ${String(e).slice(0,120)}`));
    await page.goto('http://localhost:3000' + path, { waitUntil: 'networkidle' });

    // horizontal overflow check
    const overflow = await page.evaluate(() => {
      const de = document.documentElement;
      return { scroll: de.scrollWidth, client: de.clientWidth };
    });
    if (overflow.scroll > overflow.client + 1) {
      problems.push(`OVERFLOW ${path} @${width}px: scrollWidth ${overflow.scroll} > ${overflow.client}`);
    }

    // touch target check on mobile widths
    if (width <= 430) {
      const small = await page.evaluate(() => {
        const els = [...document.querySelectorAll('a[href], button, input, summary')];
        return els.filter(e => {
          const r = e.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return false;
          return r.height < 24 && !e.className.toString().includes("sr-only");
        }).length;
      });
      if (small > 0) problems.push(`SMALL-TARGETS ${path} @${width}px: ${small} controls under the 24px WCAG minimum`);
    }
    await ctx.close();
  }
}
await browser.close();

console.log('\nResponsive contract — ' + PAGES.length + ' pages x ' + WIDTHS.length + ' widths = ' + (PAGES.length*WIDTHS.length) + ' checks');
console.log('-'.repeat(60));
if (problems.length === 0) console.log('  ✓ No horizontal overflow, no undersized touch targets');
else problems.slice(0,25).forEach(p => console.log('  ✗ ' + p));
console.log('\nConsole errors: ' + (consoleErrors.length || 'none'));
consoleErrors.slice(0,10).forEach(e => console.log('  ✗ ' + e));
