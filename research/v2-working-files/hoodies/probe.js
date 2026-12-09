const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', viewport:{width:1440,height:900}});
  const p = await ctx.newPage();
  for (const u of process.argv.slice(2)) {
    try { const r = await p.goto(u, {waitUntil:'domcontentloaded', timeout:45000}); await p.waitForTimeout(8000);
      const t = await p.title(); const body = (await p.content()).slice(0,200);
      console.log(r && r.status(), u, '|', t, '|', (await p.content()).length);
      if (u.includes('.json')) console.log((await p.innerText('body')).slice(0,300));
    } catch(e){ console.log('ERR', u, e.message.split('\n')[0]); }
  }
  await b.close();
})();
