import { test, expect } from 'playwright/test';

test('test', async ({ page }) => {
 await page.goto('https://api.github.com', {
waitUntil: 'domcontentloaded',
timeout: 10_000,
})

});