# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: codegen.spec.ts >> test
- Location: tests\codegen.spec.ts:7:6

# Error details

```
Error: page.goto: net::ERR_CONNECTION_RESET at https://playwright.dev/
Call log:
  - navigating to "https://playwright.dev/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.use({
  4  |   colorScheme: 'dark'
  5  | });
  6  | 
  7  | test.only('test', async ({ page }) => {
> 8  |   await page.goto('https://playwright.dev/');
     |              ^ Error: page.goto: net::ERR_CONNECTION_RESET at https://playwright.dev/
  9  |   await page.getByRole('button', { name: 'Switch between dark and light' }).click();
  10 |   await page.getByRole('button', { name: 'Switch between dark and light' }).click();
  11 |   await page.getByRole('link', { name: 'Get started' }).click();
  12 |   await page.getByRole('link', { name: 'Running and debugging tests' }).click();
  13 | });
```