import {test,expect} from '@playwright/test';
test('Part 1.1.3 navigation, reload and canonical content',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/#lesson-1.1.2');await page.getByRole('link',{name:'Next lesson 1.1.3 →',exact:true}).click();
 await expect(page.getByRole('article',{name:'Complete lesson 1.1.3'})).toBeVisible();await expect(page.getByRole('heading',{name:'Part 1.1.3 — Build feedback, first executable tests and debugging boundaries',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'14. Versioned references',exact:true})).toBeAttached();await page.reload();await expect(page.getByRole('article',{name:'Complete lesson 1.1.3'})).toBeVisible();expect(errors).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
 await page.getByRole('link',{name:'← Blueprint scope',exact:true}).click();await expect(page.locator('article h3[id^="blueprint-part-"]')).toHaveCount(20);
});
test('stale report and skipped test predictions are not full regression',async({page})=>{
 await page.goto('/#lesson-1.1.3');const lab=page.getByRole('region',{name:'Build feedback timeline'});
 await lab.getByLabel('Build scenario',{exact:true}).selectOption('stale');await expect(lab.getByRole('button',{name:'Reveal first stage'})).toBeDisabled();
 await lab.getByRole('radio',{name:'compile failure',exact:true}).check();await lab.getByRole('button',{name:'Reveal first stage'}).click();for(let i=0;i<4;i++)await lab.getByRole('button',{name:'Next stage'}).click();await expect(lab.getByRole('status')).toContainText('Report: stale');await expect(lab.getByRole('status')).toContainText('not satisfied');
 await lab.getByRole('button',{name:'Reset build'}).click();await expect(lab.getByRole('button',{name:'Reveal first stage'})).toBeDisabled();
 await lab.getByLabel('Build scenario',{exact:true}).selectOption('skip');await lab.getByRole('radio',{name:'skipped',exact:true}).check();await lab.getByRole('button',{name:'Reveal first stage'}).click();for(let i=0;i<4;i++)await lab.getByRole('button',{name:'Next stage'}).click();await expect(lab.getByRole('status')).toContainText('Process exit: 0');await expect(lab.getByRole('status')).toContainText('not satisfied');
});
test('search, dark theme, full regression and interview reveal',async({page})=>{
 await page.goto('/');await page.getByRole('searchbox',{name:'Search roadmap'}).fill('1.1.3');await page.locator('.results a[href="#lesson-1.1.3"]').click();
 await page.getByRole('button',{name:'Switch to dark theme'}).click();const lab=page.getByRole('region',{name:'Build feedback timeline'});await lab.getByRole('radio',{name:'full pass',exact:true}).check();await lab.getByRole('button',{name:'Reveal first stage'}).click();for(let i=0;i<4;i++)await lab.getByRole('button',{name:'Next stage'}).click();await expect(lab.getByRole('status')).toContainText('passes in this model');
 const panel=page.getByRole('region',{name:'Interview attempt and reveal'});const button=panel.getByRole('button',{name:'Reveal reasoning criteria'}).first();await expect(button).toBeDisabled();await panel.getByLabel('Your reasoning').first().fill('Inspect selected phase, skip and fresh report case names.');await button.click();await expect(panel.getByRole('status')).toContainText('fresh reports');
});
