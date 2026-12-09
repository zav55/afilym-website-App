const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',viewport:{width:1440,height:900}});
const p=await c.newPage();const r=await p.goto(process.argv[2],{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(12000);
console.log(r.status(), await p.title(), p.url());const t=await p.content();console.log(t.slice(0,300));await b.close();})();
