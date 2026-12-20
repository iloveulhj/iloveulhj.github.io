import { expect, test } from '@playwright/test';

test('본문 검색, 분류, 목차와 관련 글', async ({ page }) => {
  test.skip(!process.env.BLOG_FIXTURE_TEST, 'Requires the fixture build');
  await page.goto('/articles/');
  const search = page.getByRole('searchbox');
  await search.fill('역압전파');
  const note = page.getByRole('link', { name: /큐 관찰 기록/ });
  await expect(note).toBeVisible();
  await expect(page.getByRole('link', { name: /Worker capacity/ })).toBeHidden();
  await page.getByLabel('카테고리').selectOption('Experiments');
  await expect(page.getByText('검색 결과가 없습니다.')).toBeVisible();
  await search.fill('');
  await page.getByLabel('태그').selectOption('worker');
  await expect(note).toBeHidden();
  await page.getByRole('link', { name: /Worker capacity/ }).click();
  await expect(page.locator('article')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Measurements' }).click();
  await expect(page).toHaveURL(/#measurements$/);
  await page.getByRole('link', { name: '큐 관찰 기록' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('큐 관찰 기록');
});
