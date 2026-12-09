const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',viewport:{width:1440,height:900}});const p=await ctx.newPage();
for(const u of process.argv.slice(2)){ await p.goto(u,{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(5000);
 const l=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a')].map(a=>a.href))]); console.log(u); l.filter(x=>/pages|blogs|chapter|editorial|campaign|lookbook|collections\//.test(x)).slice(0,80).forEach(x=>console.log('  ',x));}
await b.close();})();
