const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const routes = ['home','shop','c-women','c-men','c-accessories','c-beauty','c-home','c-tech','p-w1','p-b1','p-m4','new-in','sale','finder','help','shipping','returns','payments','how-to-buy','size-guide','care','story','promise','journal','j-name','contact','meeting','corporate','track','account','wishlist','checkout','gift-cards','careers','privacy','terms','accessibility','sitemap','nope'];
  for (const w of [1440, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('response', r => { if (r.status() >= 400 && r.url().includes('8765')) errs.push(r.status() + ' ' + r.url()); });
    await p.goto('http://localhost:8765/#home'); await p.waitForTimeout(1500);
    for (const r of routes) {
      await p.evaluate(h => location.hash = h, r); await p.waitForTimeout(300);
      const o = await p.evaluate(() => { const cw = document.documentElement.clientWidth; return { sw: document.documentElement.scrollWidth, cw, h1: (document.querySelector('main h1') || {}).textContent, wide: [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > cw + 1).slice(0, 3).map(e => e.tagName + '.' + e.className) }; });
      if (o.sw > o.cw || !o.h1) console.log(w, r, JSON.stringify(o));
    }
    // flows: product with size, add, quiz, checkout
    await p.evaluate(() => location.hash = 'p-w1'); await p.waitForTimeout(400);
    await p.click('#sizes button >> nth=1'); await p.click('#add'); await p.waitForTimeout(400);
    await p.click('#closeBag');
    await p.evaluate(() => location.hash = 'finder'); await p.waitForTimeout(300);
    for (const a of ['her', 'eid', 'clothes', '99999']) { await p.click(`[data-ans="${a}"]`); await p.waitForTimeout(200); }
    const res = await p.$$eval('.card', c => c.length);
    await p.evaluate(() => location.hash = 'checkout'); await p.waitForTimeout(300);
    await p.fill('#o1', 'Test'); await p.fill('#o2', '03001234567'); await p.fill('#o4', 'House 1'); await p.click('#coF button[type=submit]'); await p.waitForTimeout(300);
    const msg = await p.textContent('#coM');
    console.log(w, 'bag', await p.textContent('#bc'), 'quiz results', res, 'checkout', msg.slice(0, 30), 'errors', JSON.stringify(errs));
    for (const [r, n] of [['home', 'home'], ['shop', 'shop'], ['p-w1', 'pdp'], ['finder', 'finder']]) {
      await p.evaluate(h => location.hash = h, r); await p.waitForTimeout(r === 'home' ? 1500 : 600);
      await p.screenshot({ path: `v3-${n}-${w}.png`, fullPage: r === 'home' });
    }
    await p.close();
  }
  await b.close();
})();
