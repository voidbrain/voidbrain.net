import { expect, test, type Page } from '@playwright/test';

// The routes of the one page: one per state (docs/DESIGN.md, "The idea"). Add a route here when a state is added.
const ROUTES = ['/#work', '/#play', '/#sleep'];

const title = (page: Page) => page.locator('#poster-title');

test('axe: no serious or critical violation in any state', { tag: '@axe' }, async ({ page }) => {
  // the helper is an ES module copied from the harness; the spec is compiled to CommonJS, so it is loaded at run time
  const { axeReport, axeRoutes } = await import('../tools/axe-routes.mjs');
  const results = await axeRoutes(ROUTES, {
    open: async (route: string) => {
      await page.goto(route);
      await expect(title(page)).toBeVisible();
      // the switch slides the sheet in from 20 % opacity: measure contrast on the settled poster
      await page.waitForFunction(() =>
        document
          .querySelector('.sheet')!
          .getAnimations()
          .every((a) => a.playState !== 'running'),
      );
    },
    evaluate: async (expression: string) => {
      // The marks layer is pure decoration (aria-hidden) and keeps its colours by the owner's decision
      // (docs/decisions/decorative-marks-contrast.md): contrast is not measured on `.mark`; every other rule still is.
      if (expression.startsWith('axe.run('))
        await page.evaluate(
          `axe.configure({ rules: [{ id: 'color-contrast', selector: '*:not(.mark)' }] })`,
        );
      return page.evaluate(expression);
    },
  });
  const { failed, text } = axeReport(results);
  expect(failed, text).toBe(false);
});

test('switches with the buttons, writes the hash and follows the back button', async ({ page }) => {
  await page.goto('/');
  await expect(title(page)).toHaveText('Work');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(title(page)).toHaveText('Play');
  await expect(page).toHaveURL(/#play$/);
  await page.goBack();
  await expect(title(page)).toHaveText('Work');
});

test('arrow keys switch, unless a focused HUD piece uses them', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard');
  await page.goto('/#work');
  await page.keyboard.press('ArrowRight');
  await expect(title(page)).toHaveText('Play');
  await page.locator('vb-topo-map').focus();
  await page.keyboard.press('ArrowRight');
  await expect(title(page)).toHaveText('Play');
});

test('the 3D figure loads after the first paint, with no console error', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/#play');
  await expect(page.locator('vb-self-model canvas')).toBeAttached({ timeout: 10_000 });
  expect(errors).toEqual([]);
});

test.describe('touch', () => {
  test.skip(({ isMobile }) => !isMobile, 'touch screens only');

  /** A one-finger drag through real touch input, so the browser applies touch-action and pointer capture. */
  async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
    const cdp = await page.context().newCDPSession(page);
    const point = (p: { x: number; y: number }) => [{ x: p.x, y: p.y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: point(from) });
    for (let i = 1; i <= 8; i++) {
      const at = { x: from.x + ((to.x - from.x) * i) / 8, y: from.y + ((to.y - from.y) * i) / 8 };
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: point(at) });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }

  async function centre(page: Page, selector: string) {
    const box = (await page.locator(selector).boundingBox())!;
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }

  test('a horizontal swipe on the poster switches', async ({ page }) => {
    await page.goto('/#work');
    const c = await centre(page, '#poster-title');
    await drag(page, { x: c.x + 100, y: c.y }, { x: c.x - 100, y: c.y });
    await expect(title(page)).toHaveText('Play');
  });

  test('a horizontal drag on a HUD piece turns it and keeps the poster', async ({ page }) => {
    await page.goto('/#work');
    await page.locator('vb-wire-cube').scrollIntoViewIfNeeded();
    const c = await centre(page, 'vb-wire-cube');
    await drag(page, { x: c.x + 60, y: c.y }, { x: c.x - 60, y: c.y });
    await expect(title(page)).toHaveText('Work');
  });
});
