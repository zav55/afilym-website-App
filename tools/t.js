const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const routes = ['home','shop','c-women','p-1','new-in','sale','search','help','shipping','returns','payments','how-to-buy','size-guide','care','story','promise','journal','j-name','contact','meeting','corporate','track','account','wishlist','checkout','gift-cards','careers','privacy','terms','accessibility','sitemap','nope'];
  for (const w of [1366, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('http://localhost:8765/#home'); await p.waitForTimeout(1500);
    const ids = await p.evaluate(() => 0); 
    for (const r of routes) {
      await p.evaluate(h => location.hash = h, r); await p.waitForTimeout(250);
      const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h1: (document.querySelector('main h1')||{}).textContent }));
      if (o.sw > o.cw || !o.h1) console.log(w, r, JSON.stringify(o));
    }
    await p.evaluate(() => location.hash = 'home'); await p.waitForTimeout(1200);
    await p.screenshot({ path: `/tmp/claude-0/s/774926767513/scratchpad/home-${w}.png`, fullPage: true });
    await p.evaluate(() => location.hash = 'shop'); await p.waitForTimeout(800);
    await p.screenshot({ path: `/tmp/claude-0/s/774926767513/scratchpad/shop-${w}.png` });
    const pid = await p.evaluate(() => document.querySelector('.card a').getAttribute('href'));
    await p.evaluate(h => location.hash = h, pid.slice(1)); await p.waitForTimeout(400);
    await p.click('#add'); await p.waitForTimeout(500);
    await p.screenshot({ path: `/tmp/claude-0/s/774926767513/scratchpad/pdp-${w}.png` });
    console.log(w, 'bag', await p.textContent('#bc'), 'errors', JSON.stringify(errs));
    await p.close();
  }
  await b.close();
})();
