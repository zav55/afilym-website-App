const { chromium } = require('playwright');
const [,, url, name] = process.argv;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', viewport:{width:1440,height:900}, deviceScaleFactor:1, locale:'en-US' });
  const p = await ctx.newPage();
  try { await p.goto(url, { waitUntil:'domcontentloaded', timeout:60000 }); } catch(e) {}
  try { await p.waitForLoadState('networkidle', { timeout:20000 }); } catch(e) {}
  for (const sel of ['#onetrust-accept-btn-handler','button:has-text("Accept all")','button:has-text("Accept All")','button:has-text("Accept")','button:has-text("Confirm my choices")','button:has-text("Allow all")']) { try { const x=p.locator(sel).first(); if (await x.isVisible({timeout:800})) { await x.click({timeout:2000}); await p.waitForTimeout(800);} } catch(e) {} }
  await p.waitForTimeout(3000);
  await p.evaluate(() => { document.querySelectorAll('#onetrust-consent-sdk').forEach(e=>e.remove());
    for (const e of document.querySelectorAll('body *')) { const s=getComputedStyle(e); if ((s.position==='fixed') && e.offsetWidth>=window.innerWidth*0.9 && e.offsetHeight>=window.innerHeight*0.9) e.remove(); }
    document.body.style.overflow='auto'; });
  await p.waitForTimeout(1000);
  await p.screenshot({ path:`/home/user/efilym-research/v2/watches/shots/${name}-desktop.jpg`, type:'jpeg', quality:70 });
  await b.close();
})();
