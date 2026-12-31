import { test, expect } from '@playwright/test';
test('Todomvcapp', async ({ page }) => {
  
await page.goto('https://todomvc.com/', {
waitUntil: 'domcontentloaded',
timeout: 10_000,
});
  await page.getByRole('link', { name: 'React New', exact: true }).click();

  const input = page.getByTestId('text-input');
  await input.fill('groceries');
  await input.press('Enter');

  const todo = page.locator('.todo-list li').filter({
    hasText: 'groceries',
  });

  await expect(todo).toHaveCount(1);
  await expect(todo).toBeVisible();
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('paybill');
  await page.getByTestId('text-input').press('Enter');
  await expect(page.getByText('paybill')).toBeVisible();
  await page.getByRole('listitem').filter({ hasText: 'paybill' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('walk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('running');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByText('running')).toBeVisible();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('listitem').filter({ hasText: 'walk' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle').dblclick();
  await page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle').uncheck();
  await page.getByText('running').click();
  await page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('button', { name: 'Clear completed' }).click();
});