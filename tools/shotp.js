const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [n, w, h] of [['desk', 1366, 900], ['phone', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto('http://localhost:8811/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1200);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(n, 'scrollWidth', sw, 'cards', await p.locator('.card').count(), 'rows', await p.locator('tbody tr').count());
    await p.screenshot({ path: `/tmp/claude-0/s/774926767513/scratchpad/p-${n}.png` });
    if (n === 'phone') { await p.locator('#sites').scrollIntoViewIfNeeded(); await p.screenshot({ path: `/tmp/claude-0/s/774926767513/scratchpad/p-phone2.png` }); }
    if (n === 'desk') { await p.locator('#footer').scrollIntoViewIfNeeded(); await p.screenshot({ path: `/tmp/claude-0/s/774926767513/scratchpad/p-desk2.png` }); }
  }
  console.log('errors', errs); await b.close();
})();
