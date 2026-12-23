import {test, expect} from '@playwright/test';

for (const width of [320,390,768,1024,1440,1920]) {
  test('layout and links at '+width, async ({page}) => {
    const errors:string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', e => { if(e.type()==='error') errors.push(e.text()) });
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /^https?:\/\//);
    await expect(page.locator('h1')).toHaveAccessibleName('Sound, refined.');
    for (const id of ['sound','craft','comfort','headphone']) {
      if(width<=700) await page.getByRole('button').click();
      await page.locator('nav [href="#'+id+'"]').click();
      await expect(page.locator('#'+id)).toBeInViewport();
      await expect(page.locator('#'+id)).not.toHaveClass(/waiting/);
    }
    await expect.poll(()=>page.evaluate(()=>[...document.images].every(img=>img.naturalWidth>0))).toBe(true);
    await page.getByText('Back to top',{exact:false}).click();
    await expect(page.locator('h1 span').first()).toBeInViewport();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
    expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('keyboard and motion',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await expect.poll(()=>page.evaluate(()=>document.getAnimations().length)).toBeGreaterThan(0);
  for(let i=0;i<3;i++) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('nav a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button')).toBeFocused();
  await expect(page.locator('nav')).toBeHidden();
  await page.locator('#craft').scrollIntoViewIfNeeded();
  await expect(page.locator('#craft')).not.toHaveClass(/waiting/);
  await expect(page.locator('#craft img')).not.toHaveCSS('transform','none');
});

test('no JavaScript',async({browser})=>{
  const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:700}});
  await page.goto('/');
  await expect(page.locator('nav')).toBeVisible();
  await page.locator('nav a').last().click();
  await expect(page.locator('#headphone')).toBeInViewport();
  await expect(page.locator('.waiting')).toHaveCount(0);
  await page.close();
});
