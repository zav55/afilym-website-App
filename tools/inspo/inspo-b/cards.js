const {chromium}=require('playwright');const fs=require('fs');
const [site,url,out]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(6000);
for(let i=0;i<3;i++){await p.keyboard.press('Escape');for(const s of ['.onetrust-close-btn-handler','#onetrust-accept-btn-handler','button:has-text("Accept")']){try{const l=p.locator(s).first();if(await l.isVisible({timeout:200}))await l.click({timeout:1000})}catch(e){}}
for(const f of p.frames()){if(/attn|attentive/.test(f.url())){try{const l=f.locator('button[aria-label*="close" i],#closeIconContainer').first();if(await l.isVisible({timeout:200}))await l.click({timeout:1000})}catch(e){}}}await p.waitForTimeout(800);}
// scroll to grid
const y=await p.evaluate(()=>{const a=[...document.querySelectorAll('main a[href*="/products/"]')].find(a=>a.querySelector('img')&&a.getBoundingClientRect().width>200);return a?a.getBoundingClientRect().top+scrollY-120:600});
await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(2500);for(let i=0;i<2;i++){await p.keyboard.press('Escape');for(const s of ['[role=dialog] button[aria-label*="lose"]','[aria-modal=true] button[aria-label*="lose"]','button[aria-label="Close"]']){try{const l=p.locator(s).first();if(await l.isVisible({timeout:300}))await l.click({timeout:1000})}catch(e){}}await p.waitForTimeout(800);}
await p.screenshot({path:out+'category-grid.jpg',type:'jpeg',quality:70});
const info=await p.evaluate(()=>{
 const rgb2hex=c=>{const m=c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/);return m?'#'+[m[1],m[2],m[3]].map(x=>(+x|0).toString(16).padStart(2,'0')).join(''):c};
 const a=[...document.querySelectorAll('main a[href*="/products/"]')].find(a=>a.querySelector('img')&&a.getBoundingClientRect().width>200);
 let card=a;while(card.parentElement&&!(/\$\d/.test(card.innerText)))card=card.parentElement;
 const grid=card.parentElement;const gc=getComputedStyle(grid);
 const img=[...card.querySelectorAll('img')].find(i=>i.getBoundingClientRect().width>100);const ir=img.getBoundingClientRect();
 const texts=[...card.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&e.getBoundingClientRect().width>0).map(e=>{const c=getComputedStyle(e);return {t:e.innerText.trim().slice(0,60),f:c.fontFamily.split(',')[0]+' '+c.fontSize+'/'+c.lineHeight+' '+c.fontWeight+' '+c.textTransform+' ls'+c.letterSpacing,color:rgb2hex(c.color)}});
 const sw=[...card.querySelectorAll('button,span,div,a,li')].filter(e=>{const r=e.getBoundingClientRect();return r.width>6&&r.width<=30&&Math.abs(r.width-r.height)<2&&getComputedStyle(e).borderRadius!=='0px'});
 const cr=card.getBoundingClientRect();
 return {cardW:Math.round(cr.width),cardH:Math.round(cr.height),img:{w:Math.round(ir.width),h:Math.round(ir.height),ratio:(ir.width/ir.height).toFixed(3),bg:rgb2hex(getComputedStyle(img.parentElement).backgroundColor),radius:getComputedStyle(img).borderRadius,count:card.querySelectorAll('img').length},texts,swatches:sw.slice(0,6).map(s=>{const r=s.getBoundingClientRect();const c=getComputedStyle(s);return Math.round(r.width)+'px r='+c.borderRadius+' border='+c.border+' bg='+rgb2hex(c.backgroundColor)}),swatchCount:sw.length,buttons:[...card.querySelectorAll('button')].map(b=>(b.getAttribute('aria-label')||b.innerText||'').trim().slice(0,40)),grid:{display:gc.display,cols:gc.gridTemplateColumns,gap:gc.gap,w:Math.round(grid.getBoundingClientRect().width),pad:gc.padding},cardText:card.innerText.trim().replace(/\n+/g,' | ').slice(0,300),next3:[...grid.children].slice(1,6).map(c=>c.innerText.trim().replace(/\n+/g,' | ').slice(0,200))};
});
const box=await p.evaluate(()=>{const a=[...document.querySelectorAll('main a[href*="/products/"]')].find(a=>a.querySelector('img')&&a.getBoundingClientRect().width>200);const r=a.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}});
const imgsBefore=await p.evaluate(()=>{const a=[...document.querySelectorAll('main a[href*="/products/"]')].find(a=>a.querySelector('img')&&a.getBoundingClientRect().width>200);return [...a.closest('div').parentElement.querySelectorAll('img')].map(i=>(i.currentSrc||'').split('?')[0].slice(-40)+' op'+getComputedStyle(i).opacity+' w'+Math.round(i.getBoundingClientRect().width))});
await p.mouse.move(box.x+box.w/2,box.y+box.h/3);await p.waitForTimeout(1500);
const imgsAfter=await p.evaluate(()=>{const a=[...document.querySelectorAll('main a[href*="/products/"]')].find(a=>a.querySelector('img')&&a.getBoundingClientRect().width>200);return [...a.closest('div').parentElement.querySelectorAll('img')].map(i=>(i.currentSrc||'').split('?')[0].slice(-40)+' op'+getComputedStyle(i).opacity+' w'+Math.round(i.getBoundingClientRect().width))});
await p.screenshot({path:out+'category-card-hover.jpg',type:'jpeg',quality:70,clip:{x:0,y:Math.max(0,box.y-10),width:1440,height:Math.min(890-Math.max(0,box.y-10),box.h+260)}});
info.hover={imgsBefore,imgsAfter};
const d=JSON.parse(fs.readFileSync(out+'data.json'));d.pages.category.cardDetail=info;fs.writeFileSync(out+'data.json',JSON.stringify(d,null,1));
console.log(JSON.stringify(info,null,1));await b.close();})();
