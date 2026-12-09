const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto(process.argv[2],{waitUntil:'domcontentloaded'});await p.waitForTimeout(7000);await p.keyboard.press('Escape');await p.waitForTimeout(1000);
console.log(await p.evaluate(()=>[...document.querySelectorAll('button,[role=button],a')].filter(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.width<80&&r.height<80&&r.top>700&&r.left>1100}).map(b=>b.outerHTML.slice(0,300)).join('\n---\n')));
await b.close()})();
