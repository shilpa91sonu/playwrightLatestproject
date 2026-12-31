# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: todomvc.spec.ts >> test
- Location: tests\todomvc.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'What needs to be done?' })

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - complementary [ref=f2e2]:
    - generic [ref=f2e3]:
      - heading "React" [level=3] [ref=f2e4]
      - generic [ref=f2e5]:
        - heading "React" [level=5] [ref=f2e6]
        - link "Source" [ref=f2e7] [cursor=pointer]:
          - /url: https://github.com/tastejs/todomvc/tree/gh-pages/examples/react
        - heading "TypeScript + React" [level=5] [ref=f2e8]
        - link "Demo" [ref=f2e9] [cursor=pointer]:
          - /url: /examples/typescript-react
        - text: ","
        - link "Source" [ref=f2e10] [cursor=pointer]:
          - /url: https://github.com/tastejs/todomvc/tree/gh-pages/examples/typescript-react
    - separator [ref=f2e11]
    - blockquote [ref=f2e12]:
      - paragraph [ref=f2e13]: “ React is a JavaScript library for building user interfaces. You compose UI from function components and describe state with hooks; React handles the rendering and keeps the UI in sync as state changes. The modern ecosystem (createRoot, Suspense, Server Components) builds on the same component model. ”
      - link "React" [ref=f2e15] [cursor=pointer]:
        - /url: http://facebook.github.io/react
    - separator [ref=f2e16]
    - heading "Official Resources" [level=4] [ref=f2e17]
    - list [ref=f2e18]:
      - listitem [ref=f2e19]:
        - link "Quick Start" [ref=f2e20] [cursor=pointer]:
          - /url: https://react.dev/learn
      - listitem [ref=f2e21]:
        - link "API Reference" [ref=f2e22] [cursor=pointer]:
          - /url: https://react.dev/reference/react
      - listitem [ref=f2e23]:
        - link "Philosophy" [ref=f2e24] [cursor=pointer]:
          - /url: https://petehuntsposts.quora.com/React-Under-the-Hood
      - listitem [ref=f2e25]:
        - link "React Community" [ref=f2e26] [cursor=pointer]:
          - /url: https://react.dev/community
    - heading "Community" [level=4] [ref=f2e27]
    - list [ref=f2e28]:
      - listitem [ref=f2e29]:
        - link "ReactJS on Stack Overflow" [ref=f2e30] [cursor=pointer]:
          - /url: https://stackoverflow.com/questions/tagged/reactjs
    - generic [ref=f2e31]:
      - separator [ref=f2e32]
      - emphasis [ref=f2e33]:
        - text: If you have other helpful links to share, or find any of the links above no longer work, please
        - link "let us know" [ref=f2e34] [cursor=pointer]:
          - /url: https://github.com/tastejs/todomvc/issues
        - text: .
  - generic [ref=f2e35]:
    - generic [ref=f2e36]:
      - heading "todos" [level=1] [ref=f2e37]
      - textbox "New Todo Input" [active] [ref=f2e38]:
        - /placeholder: What needs to be done?
    - text: ❯
  - contentinfo [ref=f2e39]:
    - paragraph [ref=f2e40]: Double-click to edit a todo
    - paragraph [ref=f2e41]: Created by the TodoMVC Team
    - paragraph [ref=f2e42]:
      - text: Part of
      - link "TodoMVC" [ref=f2e43] [cursor=pointer]:
        - /url: http://todomvc.com/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://todomvc.com/', {
  5  | waitUntil: 'domcontentloaded',
  6  | timeout: 10_000,
  7  | });
  8  |   await page.getByRole('link', { name: 'React New', exact: true }).click();
  9  |  
> 10 |   await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
     |                                                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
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