import { test,expect } from '@playwright/test';

test('full canonical roadmap renders with all anchors and no page errors',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Production Java & Spring Engineering',exact:true})).toBeVisible();
  await expect(page.locator('article h3[id^="phase-"]')).toHaveCount(9);
  await expect(page.locator('article h4[id^="cluster-"]')).toHaveCount(40);
  await expect(page.locator('article li[id^="scope-"]')).toHaveCount(228);
  await expect(page.locator('#section-13')).toBeAttached();
  expect(errors).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
});

test('sidebar expands, navigates to cluster and scope, and supports direct deep links',async({page})=>{
  await page.goto('/');
  await page.getByRole('button',{name:'Expand phase 6',exact:true}).click();
  await page.getByRole('button',{name:'Expand cluster 6.5',exact:true}).click();
  await page.getByRole('navigation',{name:'Roadmap navigation'}).locator('a[href="#scope-6.5.5"]').click();
  await expect(page).toHaveURL(/#scope-6\.5\.5$/);
  await expect(page.locator('#scope-6\\.5\\.5')).toBeInViewport();
  await page.reload();
  await expect(page.locator('#scope-6\\.5\\.5')).toBeInViewport();
  await expect(page.getByRole('button',{name:'Collapse cluster 6.5',exact:true})).toBeVisible();
});

test('search navigates to scope and theme persists after reload',async({page})=>{
  await page.goto('/');
  await page.getByRole('searchbox',{name:'Search roadmap'}).fill('6.5.5');
  await page.locator('.results a[href="#scope-6.5.5"]').click();
  await expect(page).toHaveURL(/#scope-6\.5\.5$/);
  await page.getByRole('button',{name:'Switch to dark theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.getByRole('button',{name:'Switch to light theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
});
