const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
const u=process.argv[2];await p.goto(u,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(6000);
const links=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>[a.innerText.trim().replace(/\s+/g,' ').slice(0,50),a.getAttribute('href')]).filter(x=>x[0]));
const seen=new Set();for(const l of links){const k=l[1];if(seen.has(k))continue;seen.add(k);console.log(l[0],'|',l[1])}
await b.close()})()
