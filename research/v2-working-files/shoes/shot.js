const { chromium } = require('playwright');
const fs = require('fs');
const [,, url, out, mode] = process.argv;
const mobile = mode === 'm';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({
    userAgent: mobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
                      : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    viewport: mobile ? {width:390,height:844} : {width:1440,height:900}, deviceScaleFactor: 1, locale:'en-US',
    isMobile: mobile, hasTouch: mobile });
  const p = await ctx.newPage();
  let status;
  try { const r = await p.goto(url, {waitUntil:'domcontentloaded', timeout:60000}); status = r && r.status(); } catch(e){ console.log('goto err', e.message); }
  try { await p.waitForLoadState('networkidle', {timeout:20000}); } catch(e){}
  for (const sel of ['button:has-text("Accept All")','button:has-text("Accept")','button:has-text("Agree")','#onetrust-accept-btn-handler','button[aria-label="Close"]','button:has-text("Close")']) {
    try { const el = p.locator(sel).first(); if (await el.isVisible({timeout:800})) { await el.click({timeout:2000}); await p.waitForTimeout(500);} } catch(e){}
  }
  const h = await p.evaluate(()=>document.body.scrollHeight);
  for (let y=0; y<Math.min(h,9000); y+=600) { await p.evaluate(y=>window.scrollTo(0,y), y); await p.waitForTimeout(350); }
  await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(1500);
  for (const sel of ['button:has-text("Accept All")','#onetrust-accept-btn-handler','button[aria-label="Close"]','button:has-text("Close")']) {
    try { const el = p.locator(sel).first(); if (await el.isVisible({timeout:500})) { await el.click({timeout:2000});} } catch(e){}
  }
  await p.keyboard.press('Escape').catch(()=>{}); await p.waitForTimeout(500);
  try { const btns = p.locator('[role=dialog] button[aria-label*=lose i], button[aria-label*="close" i]'); const n=await btns.count(); for(let i=0;i<n;i++){ try{ if(await btns.nth(i).isVisible()) await btns.nth(i).click({timeout:1500}); }catch(e){} } } catch(e){}
  await p.waitForTimeout(800);
  const W = mobile?390:1440; const H = Math.min(await p.evaluate(()=>document.body.scrollHeight), 6000);
  await p.screenshot({path: out, type:'jpeg', quality:70, clip:{x:0,y:0,width:W,height:H}, fullPage:true});
  const imgs = await p.evaluate(()=>{
    const s = new Set();
    document.querySelectorAll('img,source').forEach(i=>{ const v=i.currentSrc||i.src||''; if(v) s.add(v); const ss=i.srcset||i.getAttribute('srcset'); if(ss) ss.split(',').forEach(x=>s.add(x.trim().split(' ')[0])); });
    return [...s];
  });
  const links = await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.href));
  fs.writeFileSync(out.replace(/\.jpg$/,'.json').replace(/.*\//, process.cwd()+'/'), JSON.stringify({url, status, title: await p.title(), imgs, links},null,1));
  console.log(url, status, await p.title(), imgs.length);
  await b.close();
})();
