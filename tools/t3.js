const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
 for (const w of [1366, 390]) { const p = await b.newPage({ viewport: { width: w, height: 860 } });
  await p.goto('http://localhost:8765/#home'); await p.waitForTimeout(1800);
  await p.screenshot({ path: `hero-${w}.png` }); await p.close(); }
 await b.close(); })();
