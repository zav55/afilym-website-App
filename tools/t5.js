const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
 await p.goto('http://localhost:8765/#p-w1'); await p.waitForTimeout(800);
 await p.evaluate(() => window.scrollTo(0, 1500)); await p.waitForTimeout(500);
 console.log('pdp scrolled', await p.evaluate(() => document.getElementById('sticky').className));
 await p.evaluate(() => location.hash = 'home'); await p.waitForTimeout(800);
 console.log('home', await p.evaluate(() => document.getElementById('sticky').className));
 console.log(await p.evaluate(() => [...document.querySelectorAll('#track span')].slice(0,4).map(s => { const r = s.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.width), getComputedStyle(s.parentNode).display]; })));
 await b.close(); })();
