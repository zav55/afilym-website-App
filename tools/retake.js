const { chromium } = require('playwright');
const sites = require('./sites.json');
const ids = ['aliexpress','allbirds','bose','fenty','flipkart','liquiddeath','on','oura','ourplace','rarebeauty','samsung','skims','temu'];
(async () => {
  const b = await chromium.launch();
  for (const s of sites.filter(x => ids.includes(x.id))) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
    const p = await ctx.newPage();
    try {
      await p.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await p.waitForTimeout(7000);
      for (let i = 0; i < 2; i++) {
        await p.keyboard.press('Escape');
        for (const sel of ['#onetrust-accept-btn-handler','button:has-text("Accept")','button:has-text("No thanks")','button:has-text("No, thanks")','[aria-label*="close" i]','[aria-label*="dismiss" i]','button[class*="close" i]','.needsclick button']) {
          try { const l = p.locator(sel).first(); if (await l.isVisible({timeout:300})) await l.click({ timeout: 800 }); } catch (e) {}
        }
        await p.waitForTimeout(800);
      }
      await p.screenshot({ path: `/home/user/efilym-research/top50/shots/${s.id}.jpg`, type: 'jpeg', quality: 60 });
      console.log(s.id, 'ok');
    } catch (e) { console.log(s.id, 'err', e.message.slice(0, 80)); }
    await ctx.close();
  }
  await b.close();
})();
