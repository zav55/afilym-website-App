const { chromium } = require('playwright'); const fs=require('fs');
const OUT='/home/user/efilym-research/v2/hoodies/shots';
const UA_D='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UA_M='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
async function dismiss(p){for (const sel of ['#onetrust-accept-btn-handler','.onetrust-close-btn-handler','button[aria-label*="lose"]','button[aria-label*="ismiss"]','[class*="modal"] button[class*="close"]','button:has-text("Accept")']){try{const e=p.locator(sel).first(); if(await e.isVisible({timeout:400})) await e.click({timeout:1500});}catch(e){}} await p.keyboard.press('Escape').catch(()=>{}); await p.waitForTimeout(500);}
const jobs=JSON.parse(process.argv[2]);
(async()=>{
  const b=await chromium.launch(); const imgs={};
  for (const [name,url,mode] of jobs){
    const mob=mode==='m';
    const ctx=await b.newContext({userAgent:mob?UA_M:UA_D,viewport:mob?{width:390,height:844}:{width:1440,height:900},deviceScaleFactor:1,isMobile:mob,hasTouch:mob});
    const p=await ctx.newPage();
    try{
      await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
      await p.waitForLoadState('networkidle',{timeout:20000}).catch(()=>{});
      for (const sel of ['#onetrust-accept-btn-handler','button:has-text("Accept")','button:has-text("Accept All")','button:has-text("I Accept")','.onetrust-close-btn-handler','#onetrust-close-btn-container button','button[aria-label*="lose"]','button[aria-label="Close"]','button:has-text("Close")']){
        try{ const e=p.locator(sel).first(); if(await e.isVisible({timeout:500})) await e.click({timeout:1500}); }catch(e){}
      }
      await p.keyboard.press('Escape').catch(()=>{});
      const H=await p.evaluate(()=>document.body.scrollHeight);
      for(let y=0;y<Math.min(H,9000);y+=600){ await p.evaluate(y=>window.scrollTo(0,y),y); await p.waitForTimeout(250);}
      await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(1500); await dismiss(p);
      const h=Math.min(await p.evaluate(()=>document.body.scrollHeight),6000);
      await p.screenshot({path:`${OUT}/${name}.jpg`,type:'jpeg',quality:70,fullPage:true,clip:{x:0,y:0,width:mob?390:1440,height:h}});
      imgs[name]=await p.evaluate(()=>[...document.querySelectorAll('img')].map(i=>({src:i.currentSrc||i.src,alt:i.alt,w:i.getBoundingClientRect().width,h:i.getBoundingClientRect().height})).filter(i=>i.w>300));
      console.log('ok',name,h,imgs[name].length);
    }catch(e){console.log('ERR',name,e.message.split('\n')[0]);}
    await ctx.close();
  }
  fs.writeFileSync(process.argv[3]||'pageimgs.json',JSON.stringify(imgs,null,1)); await b.close();
})();
