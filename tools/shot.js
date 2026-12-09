const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [n,w,h] of [['d',1366,2200],['m',390,1800]]){const p=await b.newPage({viewport:{width:w,height:h}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
await p.screenshot({path:`site-${n}.png`});console.log(n,errs, await p.evaluate(()=>document.documentElement.scrollWidth));}
const p=await b.newPage({viewport:{width:1366,height:900}});await p.goto('http://localhost:8765/#p-1');await p.waitForTimeout(1000);await p.screenshot({path:'site-p.png'});
await b.close();})();
