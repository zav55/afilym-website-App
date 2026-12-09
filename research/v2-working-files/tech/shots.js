const {chromium}=require('playwright');
const OUT='/home/user/efilym-research/v2/tech/shots/';
const UA_D='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UA_M='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const jobs=[['zero-home','https://zerolifestyle.co/',['d','m']],['zero-collection-smartwatches','https://zerolifestyle.co/collections/smart-watches',['d','m']],['zero-collection-earbuds','https://zerolifestyle.co/collections/earbuds-collection',['d']],['zero-product-luna','https://zerolifestyle.co/products/luna-smart-watch',['d']],['zero-product-storm','https://zerolifestyle.co/products/storm',['d']]];
(async()=>{const b=await chromium.launch();
for(const [name,url,modes] of jobs) for(const m of modes){
 const c=await b.newContext(m=='d'?{userAgent:UA_D,viewport:{width:1440,height:900},deviceScaleFactor:1}:{userAgent:UA_M,viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const p=await c.newPage();
 try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForLoadState('networkidle',{timeout:20000}).catch(()=>{});
 await p.waitForTimeout(3000);await p.keyboard.press('Escape');
 for(const s of ['button:has-text("Accept")','button:has-text("No thanks")','[aria-label="Close"]','.klaviyo-close-form','button.needsclick[aria-label*="Close"]']){const e=await p.$(s);if(e&&await e.isVisible())await e.click().catch(()=>{});}
 const H=await p.evaluate(()=>document.body.scrollHeight);
 for(let y=0;y<Math.min(H,8000);y+=600){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(300);}
 await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(1500);
 const h=Math.min(await p.evaluate(()=>document.body.scrollHeight),6000);
 const w=m=='d'?1440:390;
 await p.screenshot({path:OUT+name+'-'+(m=='d'?'desktop':'mobile')+'.jpg',type:'jpeg',quality:70,fullPage:true,clip:{x:0,y:0,width:w,height:h}});
 console.log('ok',name,m,h,await p.title());}catch(e){console.log('ERR',name,m,e.message)}
 await c.close();}
await b.close();})();
