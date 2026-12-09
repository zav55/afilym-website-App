const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 800 } });
  for (const r of ['shop','sale','c-women','search','home','checkout','p-1']) {
    await p.goto('http://localhost:8765/#' + r); await p.waitForTimeout(700);
    const o = await p.evaluate(() => { const cw = document.documentElement.clientWidth; const wide = [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > cw + 1).slice(0, 3).map(e => e.className || e.tagName); return { sw: document.documentElement.scrollWidth, cw, wide }; });
    console.log(r, JSON.stringify(o));
  }
  await b.close();
})();
