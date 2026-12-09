const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(5000);await p.click('.js-cookie_consent-btn').catch(()=>{});await p.keyboard.press('Escape');
await p.evaluate(()=>scrollTo(0,700));await p.waitForTimeout(1200);await p.screenshot({path:'/home/user/efilym-research/inspo/ordinary/product-info-block.jpg',type:'jpeg',quality:70});
await p.evaluate(()=>scrollTo(0,1600));await p.waitForTimeout(1200);await p.screenshot({path:'/home/user/efilym-research/inspo/ordinary/product-overview-block.jpg',type:'jpeg',quality:70});
const atc=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(b=>/add to cart/i.test(b.innerText)&&b.offsetHeight>0);const s=getComputedStyle(e);return {h:e.offsetHeight,w:e.offsetWidth,bg:s.backgroundColor,color:s.color,radius:s.borderRadius,border:s.borderTop,font:s.fontFamily,size:s.fontSize,pad:s.padding}});
const size=await p.evaluate(()=>{const e=[...document.querySelectorAll('#maincontent *')].find(b=>b.innerText&&b.innerText.trim()=='30ml'&&b.offsetHeight>20);const s=getComputedStyle(e);return {tag:e.tagName,h:e.offsetHeight,w:e.offsetWidth,bg:s.backgroundColor,color:s.color,radius:s.borderRadius,border:s.borderTop}});
console.log(JSON.stringify({atc,size}));await b.close();})();
