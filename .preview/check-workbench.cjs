const { chromium } = require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
const sharp = require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({headless:true, channel:'msedge'});
  const page = await browser.newPage();
  const errors=[];
  page.on('pageerror', error => errors.push(error.message));
  const widths=[1440,768,390,320];
  const reports=[];
  for(const width of widths) {
    await page.setViewportSize({width,height:900});
    await page.goto('http://127.0.0.1:5501/workbench.html');
    await page.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(img=>{img.loading='eager'; return img.decode().catch(()=>{});}));});
    await page.waitForTimeout(400);
    const report=await page.evaluate(()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,navOpacity:getComputedStyle(document.querySelector('.nav-links')).opacity,navVisible:getComputedStyle(document.querySelector('.nav-links')).visibility,brokenImages:[...document.images].filter(img=>img.getAttribute('src')&&(!img.complete||!img.naturalWidth)).map(img=>img.src),overflow:[...document.querySelectorAll('main *')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left< -1);}).map(el=>el.className)}));
    assert(report.documentWidth<=width,JSON.stringify(report));
    assert.equal(report.brokenImages.length,0,JSON.stringify(report));
    reports.push(report);
    if(width===1440||width===390) {
      await page.screenshot({path:`.preview/workbench-${width}-top.png`});
      await page.locator('#posting').scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({path:`.preview/workbench-${width}-posting.png`});
    }
  }
  await page.setViewportSize({width:1440,height:900});
  await page.goto('http://127.0.0.1:5501/workbench.html');
  const firstScreen=page.locator('[data-zoom]').first();
  assert.deepEqual(await page.locator('.case-section').evaluateAll(sections=>sections.map(section=>section.id)), ['overview','research','system','experience','posting','testing']);
  assert.equal(await page.locator('#testing .maze-metrics dd').first().textContent(), '7 of 7');
  await firstScreen.click();
  assert(await page.locator('#screen-dialog').evaluate(el=>el.open));
  assert(await page.locator('#expanded-screen').evaluate(img=>img.naturalWidth>0));
  await page.keyboard.press('Escape');
  assert(!(await page.locator('#screen-dialog').evaluate(el=>el.open)));
  assert(await firstScreen.evaluate(el=>el===document.activeElement));
  await page.locator('[href="assets/workbench/provider-home.png"]').click();
  await page.locator('#expanded-screen').evaluate(img=>img.decode());
  assert(await page.locator('#screen-dialog').evaluate(el=>el.scrollHeight>el.clientHeight));
  await page.keyboard.press('Escape');
  await page.setViewportSize({width:320,height:568});
  await page.goto('http://127.0.0.1:5501/workbench.html');
  await page.locator('.menu-toggle').click();
  assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
  await page.locator('[data-zoom]').first().click();
  const dialogBounds=await page.locator('#screen-dialog').boundingBox();
  assert(dialogBounds.x>=0&&dialogBounds.x+dialogBounds.width<=320);
  await page.keyboard.press('Escape');
  await page.goto('http://127.0.0.1:5501/');
  await page.locator('[data-project="workbench"]').click();
  assert.equal(await page.locator('#case-study-link').getAttribute('href'),'workbench.html');
  assert(await page.locator('#preview-media img').evaluate(img=>img.complete&&img.naturalWidth>0));
  await page.locator('#case-study-link').click();
  assert(page.url().endsWith('/workbench.html'));
  await page.goto('http://127.0.0.1:5501/');
  assert.equal(await page.locator('.project-case-study').getAttribute('href'),'workbench.html');
  await page.setViewportSize({width:1440,height:900});
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.screenshot({path:'.preview/workbench-home-card.png'});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:5501/workbench.html');
  assert.equal(await page.locator('.hero-phone').evaluate(el=>getComputedStyle(el).transform),'none');
  await page.locator('#testing').evaluate(el=>el.scrollIntoView());
  assert.equal(await page.locator('.maze-feature > p').first().evaluate(el=>getComputedStyle(el).color), 'rgb(225, 233, 242)');
  await page.screenshot({path:'.preview/workbench-1440-maze.png'});
  const assets=[];
  for(const filename of fs.readdirSync('assets/workbench').filter(f=>f.endsWith('.png'))) {
    const metadata=await sharp(path.join('assets/workbench',filename)).metadata();
    assets.push({filename,width:metadata.width,height:metadata.height,size:fs.statSync(path.join('assets/workbench',filename)).size});
  }
  assert.equal(errors.length,0,JSON.stringify(errors));
  console.log(JSON.stringify({reports,errors,assets,checks:'Desktop/mobile layout, images, expanded-screen dismissal and focus restoration, 320px navigation, homepage preview and direct link, and reduced motion passed.'},null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
