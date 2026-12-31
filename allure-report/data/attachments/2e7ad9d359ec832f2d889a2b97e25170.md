# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: todomvc.spec.ts >> test
- Location: tests\todomvc.spec.ts:3:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_RESET at https://todomvc.com/
Call log:
  - navigating to "https://todomvc.com/", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
> 4  |   await page.goto('https://todomvc.com/', {
     |              ^ Error: page.goto: net::ERR_CONNECTION_RESET at https://todomvc.com/
  5  | waitUntil: 'domcontentloaded',
  6  | timeout: 10_000,
  7  | });
  8  |   await page.getByRole('link', { name: 'React New', exact: true }).click();
  9  |  
  10 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  11 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('walk');
  12 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  13 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('groceries');
  14 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  15 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('paybill');
  16 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  17 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('running');
  18 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  19 |   await page.getByRole('link', { name: 'All' }).click();
  20 |   await page.getByRole('listitem').filter({ hasText: 'walk' }).getByLabel('Toggle Todo').check();
  21 |   await page.getByRole('link', { name: 'Completed' }).click();
  22 |   await page.getByRole('button', { name: 'Clear completed' }).click();
  23 |   await page.getByRole('link', { name: 'All' }).click();
  24 |   await page.getByRole('listitem').filter({ hasText: 'paybill' }).getByLabel('Toggle Todo').check();
  25 |   await page.getByRole('button', { name: 'Clear completed' }).click();
  26 |   await page.getByRole('listitem').filter({ hasText: 'groceries' }).getByLabel('Toggle Todo').check();
  27 |   await page.getByRole('button', { name: 'Clear completed' }).click();
  28 |   await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
  29 |   await page.getByRole('link', { name: 'Completed' }).click();
  30 |   await page.getByRole('button', { name: 'Clear completed' }).click();
  31 | });
```