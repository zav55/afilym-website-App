const {chromium}=require('playwright');const fs=require('fs');
const OUT='/home/user/efilym-research/inspo/on/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
const d=JSON.parse(fs.readFileSync(OUT+'data.json'));const url=d.pages.product.finalUrl;
await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(6000);
const close=async()=>{for(let i=0;i<2;i++){await p.keyboard.press('Escape');for(const s of ['#onetrust-accept-btn-handler','[role=dialog] button[aria-label*="lose"]','button[aria-label="Close"]']){try{const l=p.locator(s).first();if(await l.isVisible({timeout:300}))await l.click({timeout:1000})}catch(e){}}await p.waitForTimeout(700);}};
await close();
await p.evaluate(()=>window.scrollTo(0,1600));await p.waitForTimeout(1200);await p.evaluate(()=>window.scrollTo(0,1300));await p.waitForTimeout(1500);
await p.screenshot({path:OUT+'product-scrollup-header.jpg',type:'jpeg',quality:70});
const hdr=await p.evaluate(()=>[...document.querySelectorAll('header')].map(h=>{const r=h.getBoundingClientRect();const c=getComputedStyle(h);return c.position+' top='+Math.round(r.top)+' h='+Math.round(r.height)+' bg='+c.backgroundColor}));
await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(800);await close();
await p.getByRole('button',{name:/select a size/i}).first().click();await p.waitForTimeout(1500);
await p.screenshot({path:OUT+'product-size-picker.jpg',type:'jpeg',quality:70});
const sizes=await p.evaluate(()=>{const els=[...document.querySelectorAll('button,label,li,[role=option],[role=radio]')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&/^(\d{1,2}(\.5)?)$/.test((e.innerText||'').trim())});return {count:els.length,sample:els.slice(0,4).map(e=>{const c=getComputedStyle(e);const r=e.getBoundingClientRect();return e.tagName+' '+e.innerText.trim()+' '+Math.round(r.width)+'x'+Math.round(r.height)+' r='+c.borderRadius+' border='+c.border+' bg='+c.backgroundColor+' font='+c.fontFamily.split(',')[0]+' '+c.fontSize})}});
// accordion open
await p.keyboard.press('Escape');await p.waitForTimeout(800);
try{await p.getByRole('button',{name:/size & fit/i}).first().click();await p.waitForTimeout(1200);}catch(e){}
const sf=await p.evaluate(()=>{const h=[...document.querySelectorAll('h2,button')].find(e=>/SIZE & FIT/i.test(e.innerText));let s=h;for(let i=0;i<4&&s.parentElement;i++)s=s.parentElement;return s.innerText.slice(0,800)});
await p.screenshot({path:OUT+'product-accordion.jpg',type:'jpeg',quality:70});
d.pages.product.extraProbe={headerOnScrollUp:hdr,sizePicker:sizes,sizeFitAccordion:sf};
fs.writeFileSync(OUT+'data.json',JSON.stringify(d,null,1));
console.log(JSON.stringify(d.pages.product.extraProbe,null,1));await b.close();})();
