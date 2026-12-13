// With Playwright and Chromium available: playwright test tests/gallery.spec.cjs
const { test, expect } = require('playwright/test');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');

test.use({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });

test.beforeEach(async ({ page }) => {
    await page.goto(pathToFileURL(resolve(__dirname, '../paintings.html')).href);
});

test('Escape restores focus and the next painting opens without the previous lens', async ({ page }) => {
    const cards = page.locator('.painting-card');
    const lens = page.locator('.zoom-lens');
    await cards.first().focus();
    const description = await cards.first().locator('img').getAttribute('alt');
    const title = await cards.first().getAttribute('data-title');
    const material = await cards.first().getAttribute('data-material');
    expect(description).toBeTruthy();
    expect(description).not.toBe(title);
    await expect(cards.first()).toHaveAccessibleName(`${title}, ${material}. ${description}`);
    await page.keyboard.press('Enter');
    await expect(page.locator('#modalImage')).toHaveAttribute('alt', description);
    await expect(page.getByRole('button', { name: 'Close painting' })).toBeFocused();
    await page.locator('#modalImage').hover();
    await expect(lens).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(cards.first()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(cards.nth(1)).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.getByRole('dialog')).toHaveAccessibleName(await cards.nth(1).getAttribute('data-title'));
    await expect(lens).toBeHidden();
});

test.describe('touch gallery', () => {
    test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

    test('a drag moves the lens and releasing clears it', async ({ page }) => {
        await page.locator('.painting-card').first().tap();
        const image = page.locator('#modalImage');
        await image.evaluate(img => img.decode());
        const box = await image.boundingBox();
        const lens = page.locator('.zoom-lens');
        const session = await page.context().newCDPSession(page);
        const y = box.y + box.height / 2;
        const x = box.x + box.width / 2;
        await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        await expect(lens).toBeVisible();
        const start = await lens.boundingBox();
        await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + 40, y }] });
        await expect.poll(async () => (await lens.boundingBox())?.x).toBeGreaterThan(start.x);
        await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await expect(lens).toBeHidden();
        await image.tap();
        await expect(lens).toBeHidden();

        await page.setViewportSize({ width: 568, height: 320 });
        await expect(page.locator('#modalMaterial')).toBeInViewport({ ratio: 1 });
    });
});
