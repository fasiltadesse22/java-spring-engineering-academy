import {test,expect} from '@playwright/test';
test('namespace lesson navigation, canonical rendering and previous lesson handoff',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/#lesson-1.1.1');
 await page.getByRole('link',{name:'Next lesson 1.1.2 →',exact:true}).click();
 await expect(page.getByRole('article',{name:'Complete lesson 1.1.2'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Part 1.1.2 — Packages, imports, classpath and module boundaries',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'15. Versioned technical references',exact:true})).toBeAttached();
 await page.reload();await expect(page.getByRole('article',{name:'Complete lesson 1.1.2'})).toBeVisible();
 expect(errors).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
 await page.getByRole('link',{name:'← Blueprint scope',exact:true}).click();await expect(page.locator('article h3[id^="blueprint-part-"]')).toHaveCount(20);
});
test('editable lookup root, ambiguity, package visibility and reset',async({page})=>{
 await page.goto('/#lesson-1.1.2');const lab=page.getByRole('region',{name:'Namespace and classpath resolver'});
 await lab.getByLabel('Classpath roots (colon separated)',{exact:true}).fill('lib/booking/api');
 await expect(lab.getByRole('button',{name:'Reveal lookup'})).toBeDisabled();
 await lab.getByRole('radio',{name:'missing',exact:true}).check();await lab.getByRole('button',{name:'Reveal lookup'}).click();
 await expect(lab.getByRole('status')).toContainText('lib/booking/api/booking/api/Resource.class');
 await lab.getByRole('button',{name:'Two wildcard imports',exact:true}).click();await lab.getByRole('radio',{name:'ambiguous',exact:true}).check();await lab.getByRole('button',{name:'Reveal lookup'}).click();await expect(lab.getByRole('status')).toContainText('Prediction supported — ambiguous');
 await lab.getByRole('button',{name:'Package-private type',exact:true}).click();await lab.getByRole('radio',{name:'inaccessible',exact:true}).check();await lab.getByRole('button',{name:'Reveal lookup'}).click();await expect(lab.getByRole('status')).toContainText('Prediction supported — inaccessible');
 await lab.getByRole('button',{name:'Reset resolver'}).click();await expect(lab.getByRole('button',{name:'Reveal lookup'})).toBeDisabled();
});
test('module access gates and lesson-specific interview criteria in dark mode',async({page})=>{
 await page.goto('/');await page.getByRole('searchbox',{name:'Search roadmap'}).fill('1.1.2');await page.locator('.results a[href="#lesson-1.1.2"]').click();
 await page.getByRole('button',{name:'Switch to dark theme'}).click();const lab=page.getByRole('region',{name:'Namespace and classpath resolver'});
 await lab.getByLabel('exported to consumer',{exact:true}).uncheck();await lab.getByLabel('Predict module access',{exact:true}).selectOption('not exported');await lab.getByRole('button',{name:'Reveal module result'}).click();await expect(lab.getByRole('status')).toContainText('Prediction supported — not exported');
 await lab.getByRole('button',{name:'Reset modules'}).click();await expect(lab.getByRole('button',{name:'Reveal module result'})).toBeDisabled();
 const panel=page.getByRole('region',{name:'Interview attempt and reveal'});const button=panel.getByRole('button',{name:'Reveal reasoning criteria'}).first();await expect(button).toBeDisabled();await panel.getByLabel('Your reasoning').first().fill('I would derive the candidate path from the binary name and root.');await button.click();await expect(panel.getByRole('status')).toContainText('binary name');
});
