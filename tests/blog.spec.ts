import {expect,test} from '@playwright/test';
test('탐색과 테마 유지',async({page})=>{
 await page.goto('/');
 await expect(page.locator('a[href="/journey/"]')).toHaveCount(0);
 const toggle = page.getByRole('button',{name:'다크 모드'});
 await toggle.click();
 await expect(toggle.locator('.sun')).toBeVisible();
 await expect(toggle.locator('.moon')).toBeHidden();
 await toggle.press('Enter');
 await expect(toggle.locator('.moon')).toBeVisible();
 await expect(toggle).toHaveAttribute('aria-pressed','false');
 await toggle.press('Space');
 const theme=await page.locator('html').getAttribute('data-theme');
 for(const name of ['Articles','Knowledge Base','Engineering Radar','Engineering Lab','About']){
  await page.getByRole('navigation').getByRole('link',{name,exact:true}).click();
  await expect(page.getByRole('heading',{level:1})).toHaveText(name);
  await expect(page.locator('html')).toHaveAttribute('data-theme',theme!);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
});
