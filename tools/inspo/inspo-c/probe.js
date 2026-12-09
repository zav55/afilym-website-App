const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
const r=await p.goto(process.argv[2]||'https://theordinary.com/',{waitUntil:'domcontentloaded',timeout:60000}).catch(e=>console.log('ERR',e.message));
console.log('status',r&&r.status(),p.url());await p.waitForTimeout(5000);
console.log(await p.title());
const links=await p.$$eval('a',as=>as.map(a=>a.innerText.trim().replace(/\s+/g,' ')+' | '+a.href).filter(x=>x.length<200));
console.log([...new Set(links)].slice(0,300).join('\n'));
await p.screenshot({path:'probe.jpg',type:'jpeg',quality:60});await b.close();})();
