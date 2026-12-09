const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
 for (const w of [1440, 390]) { const p = await b.newPage({ viewport: { width: w, height: w > 500 ? 900 : 844 } });
  for (const [r, n] of [['home', 'home'], ['c-women', 'col'], ['p-w1', 'pdp'], ['finder', 'finder'], ['story','story']]) {
   await p.goto('http://localhost:8765/#' + r); await p.waitForTimeout(r === 'home' ? 1800 : 900);
   await p.screenshot({ path: `v4-${n}-${w}.png` }); }
  await p.goto('http://localhost:8765/#c-women'); await p.waitForTimeout(800); await p.hover('.card >> nth=0'); await p.waitForTimeout(500);
  await p.screenshot({ path: `v4-hover-${w}.png` }); await p.close(); }
 await b.close(); })();
