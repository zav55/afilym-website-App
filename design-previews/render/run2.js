const { chromium } = require('playwright'); const S = require(process.env.SC || './scenes.js'); const fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
 const only = process.argv[2];
 for (const [name, p] of Object.entries(S)) { if (only && name !== only) continue;
  const pg = await b.newPage({ viewport: { width: p.w, height: p.h } });
  pg.on('pageerror', e => console.log(name, e.message));
  await pg.goto('file://' + __dirname + '/scene.html#' + encodeURIComponent(JSON.stringify(p)));
  await pg.waitForFunction(() => window.done, null, { timeout: 120000 });
  await pg.locator('canvas').screenshot({ path: `${process.env.OUT || 'out-'}${name}.png` }); console.log('ok', name); await pg.close(); }
 await b.close(); })();
