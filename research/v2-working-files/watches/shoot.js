const { chromium } = require('playwright');
const fs = require('fs');
const [,, url, name, mode] = process.argv; // mode: d, m, both
const OUT = '/home/user/efilym-research/v2/watches/shots';
const UA_D = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UA_M = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
(async () => {
  const browser = await chromium.launch();
  const modes = mode === 'both' ? ['d','m'] : [mode||'d'];
  const imgs = new Set();
  for (const m of modes) {
    const ctx = await browser.newContext({ userAgent: m==='d'?UA_D:UA_M, viewport: m==='d'?{width:1440,height:900}:{width:390,height:844}, deviceScaleFactor:1, isMobile: m==='m', hasTouch: m==='m', locale:'en-US' });
    const page = await ctx.newPage();
    page.on('response', r => { const ct = r.headers()['content-type']||''; if (ct.startsWith('image/') && r.status()===200) imgs.add(r.url()); });
    let status;
    try { const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); status = resp && resp.status(); } catch(e) { console.log('GOTO ERR', e.message); }
    try { await page.waitForLoadState('networkidle', { timeout: 20000 }); } catch(e) {}
    for (const sel of ['#onetrust-accept-btn-handler','button:has-text("Accept all")','button:has-text("Accept All")','button:has-text("Accept")','button:has-text("I agree")','button:has-text("Agree")','button:has-text("OK")','[aria-label="Close"]']) {
      try { const b = page.locator(sel).first(); if (await b.isVisible({timeout:800})) { await b.click({timeout:2000}); await page.waitForTimeout(800);} } catch(e) {}
    }
    for (const sel of ['button:has-text("Confirm my choices")','button:has-text("Confirm My Choices")','button:has-text("Allow all")','button:has-text("Accept all cookies")']) { try { const b = page.locator(sel).first(); if (await b.isVisible({timeout:800})) { await b.click({timeout:2000}); await page.waitForTimeout(800);} } catch(e) {} }
    const killOverlays = () => page.evaluate(() => { document.querySelectorAll('#onetrust-consent-sdk,#onetrust-banner-sdk,.onetrust-pc-dark-filter,#usercentrics-root,[id*="cookie"][class*="banner"],.cookie-banner').forEach(e=>e.remove()); document.body.style.overflow='auto'; document.documentElement.style.overflow='auto'; });
    try { await killOverlays(); } catch(e) {}
    const h = await page.evaluate(() => document.body ? document.body.scrollHeight : 0);
    for (let y = 0; y < Math.min(h, 12000); y += 600) { await page.evaluate(yy => window.scrollTo(0, yy), y); await page.waitForTimeout(350); }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(1500); try { await killOverlays(); } catch(e) {}
    const dom = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('img,source').forEach(e => { if (e.currentSrc) out.push(e.currentSrc); if (e.src) out.push(e.src); const ss = e.srcset || e.getAttribute('data-srcset'); if (ss) ss.split(',').forEach(s => out.push(s.trim().split(' ')[0])); });
      document.querySelectorAll('*').forEach(e => { const bg = getComputedStyle(e).backgroundImage; const mm = bg && bg.match(/url\("?(.*?)"?\)/); if (mm) out.push(mm[1]); });
      return { out, title: document.title, text: document.body ? document.body.innerText.slice(0, 600) : '' , links: [...document.querySelectorAll('a[href]')].map(a=>a.href)};
    });
    dom.out.forEach(u => { try { imgs.add(new URL(u, location.href).href) } catch(e){ if(u.startsWith('http')) imgs.add(u)} });
    const fullH = Math.min(await page.evaluate(() => document.body ? document.body.scrollHeight : 900), 6000);
    const vp = m==='d'?{width:1440,height:900}:{width:390,height:844};
    await page.setViewportSize({ width: vp.width, height: Math.max(fullH, vp.height) }); await page.waitForTimeout(2500); try { await killOverlays(); } catch(e) {} for (let y=0;y<fullH;y+=400){ await page.evaluate(yy=>window.scrollTo(0,yy),y); await page.waitForTimeout(200);} await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(2000);
    await page.screenshot({ path: `${OUT}/${name}-${m==='d'?'desktop':'mobile'}.jpg`, type:'jpeg', quality:70, clip:{x:0,y:0,width:vp.width,height:Math.max(fullH,vp.height)} });
    console.log(JSON.stringify({ mode:m, status, title: dom.title, final: page.url(), text: dom.text.replace(/\s+/g,' ').slice(0,300) }));
    fs.writeFileSync(`links-${name}-${m}.json`, JSON.stringify(dom.links));
    await ctx.close();
  }
  fs.writeFileSync(`imgs-${name}.json`, JSON.stringify([...imgs].filter(u=>u.startsWith('http')), null, 1));
  console.log('imgs', imgs.size);
  await browser.close();
})();
