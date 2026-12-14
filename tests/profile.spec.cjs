const { test, expect } = require('playwright/test');

for (const width of [1366, 390]) {
  test('navigation, theme, language and downloads at '+width, async ({ page }) => {
    const errors=[];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({width,height:844});
    await page.addInitScript(()=>{
      window.metrics={lcp:0,cls:0,events:[]};
      for(const type of ['largest-contentful-paint','layout-shift','event']){
        new PerformanceObserver(list=>{
          for(const e of list.getEntries()){
            if(type==='largest-contentful-paint')window.metrics.lcp=e.startTime;
            if(type==='layout-shift'&&!e.hadRecentInput)window.metrics.cls+=e.value;
            if(type==='event'&&e.interactionId)window.metrics.events.push(e.duration);
          }
        }).observe({type,buffered:true,durationThreshold:16});
      }
    });
    await page.goto('/');
    const html=page.locator('html');
    await expect(html).toHaveAttribute('data-theme','dark');
    await expect(page.locator('#globe')).toHaveClass('live');
    await expect(page.locator('h1')).toContainText('徐雄');
    await page.waitForTimeout(700);
    await page.click('.primary');
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator('#globe canvas')).toBeHidden();
    const summaries=page.locator('summary');
    await expect(summaries).toHaveCount(3);
    for(const summary of await summaries.all()){
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('details[open] dt')).toHaveCount(5);
      await page.keyboard.press('Enter');
    }
    await page.click('#theme');
    await expect(html).toHaveAttribute('data-theme','light');
    await page.waitForTimeout(400);
    console.log(width,await page.evaluate(()=>window.metrics));
    for(const lang of ['CN','EN']){
      if(lang==='EN'){
        await page.click('#language');
        await expect(html).toHaveAttribute('lang','en');
        await page.goto('/');
        await expect(page).toHaveURL(/\/en\/$/);
        await expect(html).toHaveAttribute('data-theme','light');
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      const expected=lang==='EN'?'Xiong_Xu_Frontend_Engineer_Resume_EN.pdf':'徐雄_中高级前端工程师_5年经验.pdf';
      const links=page.locator('[download]');
      await expect(links).toHaveCount(2);
      for(const link of await links.all()){
        const [download]=await Promise.all([page.waitForEvent('download'),link.click()]);
        expect(download.suggestedFilename()).toBe(expected);
        expect(await download.failure()).toBeNull();
        const fs=require('node:fs');
        expect(fs.readFileSync(await download.path()).equals(fs.readFileSync('public/'+expected))).toBe(true);
      }
    }
    await page.click('#language');
    await expect(html).toHaveAttribute('lang','zh-CN');
    await page.reload();
    await expect(html).toHaveAttribute('lang','zh-CN');
    expect(errors).toEqual([]);
  });
}
test('reduced motion and WebGL fallback',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('#globe')).toHaveCSS('background-image',/orb.svg/);
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(page.locator('#globe')).toHaveClass('live');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('canvas')).toBeHidden();
  await page.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.reload();
  await page.waitForTimeout(1000);
  await expect(page.locator('#globe')).toHaveCSS('background-image',/orb.svg/);
  await expect(page.locator('canvas')).toHaveCount(0);
});
test('static content, links and metadata',async({browser,baseURL})=>{
  const page=await browser.newPage({javaScriptEnabled:false,baseURL});
  for(const path of ['/','/en/']){
    await page.goto(path);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://xiongcoding.com'+path);
    expect(JSON.parse(await page.locator('[type="application/ld+json"]').textContent()).name).toBe('徐雄');
    await page.locator('summary').first().click();
    await expect(page.locator('dd').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:xiongcoding@163.com"]')).toHaveCount(1);
    for(const hash of await page.locator('a[href^="#"]').evaluateAll(links=>links.map(a=>a.hash)))
      await expect(page.locator(hash)).toHaveCount(1);
  }
  await page.close();
});
