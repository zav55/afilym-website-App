const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 1250 } });
 for (const f of fs.readdirSync('garm').filter(f => f.endsWith('.svg'))) { await p.goto('file://' + __dirname + '/garm/' + f); await p.screenshot({ path: 'prod/' + f.replace('.svg', '.png') }); }
 await b.close(); })();
