import {test,expect} from '@playwright/test';
test('blueprint renders complete canonical scope and leaves roadmap accessible',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  await page.getByRole('navigation',{name:'Roadmap navigation'}).getByRole('link',{name:'Cluster 1.1 blueprint V1',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Cluster 1.1 deep-learning blueprint',exact:true})).toBeAttached();
  await expect(page.locator('article h2[id^="blueprint-chapter-"]')).toHaveCount(6);
  await expect(page.locator('article h3[id^="blueprint-part-"]')).toHaveCount(20);
  await expect(page.locator('#blueprint-section-10')).toBeAttached();
  expect(errors).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  await page.getByRole('link',{name:'Master roadmap V5',exact:true}).click();
  await expect(page.locator('article h4[id^="cluster-"]')).toHaveCount(40);
});
test('chapter tree, part deep link, search and reload work',async({page})=>{
  await page.goto('/#blueprint-1.1');
  await page.getByRole('button',{name:'Expand chapter C06',exact:true}).click();
  await page.locator('nav a[href="#blueprint-part-1.1.19"]').click();
  await expect(page).toHaveURL(/#blueprint-part-1\.1\.19$/);
  await expect(page.locator('[id="blueprint-part-1.1.19"]')).toBeInViewport();
  await page.reload();
  await expect(page.getByRole('button',{name:'Collapse chapter C06',exact:true})).toBeVisible();
  await expect(page.locator('[id="blueprint-part-1.1.19"]')).toBeInViewport();
  await page.getByRole('searchbox',{name:'Search roadmap'}).fill('1.1.17');
  await page.locator('.results a[href="#blueprint-part-1.1.17"]').click();
  await expect(page.locator('[id="blueprint-part-1.1.17"]')).toBeInViewport();
});
