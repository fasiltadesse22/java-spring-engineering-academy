import {test,expect} from '@playwright/test';
test('authored lesson is navigable and distinct from blueprint',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await page.getByRole('navigation',{name:'Roadmap navigation'}).locator('a[href="#lesson-1.1.1"]').click();
 await expect(page.getByRole('article',{name:'Complete lesson 1.1.1'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Part 1.1.1 — Source, compilation, launch and the first FacilityFlow checkpoint',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'14. Versioned references',exact:true})).toBeAttached();
 await page.reload();await expect(page.getByRole('article',{name:'Complete lesson 1.1.1'})).toBeVisible();
 expect(errors).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
 await page.getByRole('link',{name:'← Blueprint scope',exact:true}).click();await expect(page.locator('article h3[id^="blueprint-part-"]')).toHaveCount(20);
});
test('predict stale artifact, step, reset and check negative case in dark mode',async({page})=>{
 await page.goto('/#lesson-1.1.1');const lab=page.getByRole('region',{name:'Source to runtime interactive model'});
 await lab.getByLabel('Scenario').selectOption('stale');
 await expect(lab.getByRole('button',{name:'Reveal first stage'})).toBeDisabled();
 await lab.getByRole('radio',{name:'execution',exact:true}).check();
 await lab.getByRole('button',{name:'Reveal first stage'}).click();
 for(let i=0;i<4;i++)await lab.getByRole('button',{name:'Next stage'}).click();
 await expect(lab.getByRole('status')).toContainText('Prediction supported');await expect(lab.getByText('v1:booking',{exact:true})).toBeVisible();
 await lab.getByRole('button',{name:'Reset model'}).click();await expect(lab.getByRole('button',{name:'Reveal first stage'})).toBeDisabled();
 await page.getByRole('button',{name:'Switch to dark theme'}).click();
 await lab.getByLabel('Scenario').selectOption('entry');await lab.getByRole('radio',{name:'launch',exact:true}).check();await lab.getByRole('button',{name:'Reveal first stage'}).click();for(let i=0;i<4;i++)await lab.getByRole('button',{name:'Next stage'}).click();
 await expect(lab.getByRole('status')).toContainText('Terminal boundary: launch');
});
test('interview criteria remain hidden until attempt; search can reach authored lesson',async({page})=>{
 await page.goto('/');await page.getByRole('searchbox',{name:'Search roadmap'}).fill('1.1.1');
 await page.locator('.results a[href="#lesson-1.1.1"]').click();
 const panel=page.getByRole('region',{name:'Interview attempt and reveal'});
 const button=panel.getByRole('button',{name:'Reveal reasoning criteria'}).first();
 await expect(button).toBeDisabled();await panel.getByLabel('Your reasoning').first().fill('I would compare the artifact and source and inspect the launch command.');
 await button.click();await expect(panel.getByRole('status')).toContainText('source and artifact identity');
});
