const {chromium}=require('playwright');const fs=require('fs');
const extract=require('./extract.js');
const site=process.argv[2];
const cfg={
 skims:{home:'https://skims.com/',category:'https://skims.com/collections/clothing',about:'https://skims.com/pages/about',navSel:'header nav a, header nav button'},
 on:{home:'https://www.on.com/en-us/',category:'https://www.on.com/en-us/shop/womens/shoes',about:'https://www.on.com/en-us/explore/about-on',navSel:'header nav a, header nav button, header button'},
}[site];
const OUT='/home/user/efilym-research/inspo/'+site+'/';
const log=(...a)=>console.log(new Date().toISOString().slice(11,19),...a);
async function dismiss(p){
  for(let i=0;i<3;i++){
    await p.keyboard.press('Escape').catch(()=>{});
    const sels=['.onetrust-close-btn-handler','#onetrust-accept-btn-handler','button:has-text("No Thanks")','button:has-text("Accept all")','button:has-text("Accept")','button:has-text("Stay on")','button:has-text("Continue to")','[role="dialog"] button[aria-label*="close" i]','[aria-modal="true"] button[aria-label*="close" i]','button[aria-label="Close dialog"]','button[aria-label*="close cookie" i]','[id*="cookie" i] button[aria-label*="close" i]','[class*="cookie" i] button[aria-label*="close" i]','button[class*="close" i][class*="cookie" i]'];
    for(const s of sels){try{const l=p.locator(s).first();if(await l.isVisible({timeout:200})){await l.click({timeout:1500});log('clicked',s);await p.waitForTimeout(500);}}catch(e){}}
    for(const f of p.frames()){if(f===p.mainFrame())continue;if(!/attn|attentive|klaviyo|braze|sailthru|popup/i.test(f.url()))continue;try{const l=f.locator('button[aria-label*="close" i], button[aria-label*="dismiss" i], #closeIconContainer, [id*="close" i]').first();if(await l.isVisible({timeout:200})){await l.click({timeout:1500});log('frame-closed',f.url().slice(0,60));}}catch(e){}}
    await p.waitForTimeout(700);
  }
}
async function autoscroll(p){
  await p.evaluate(async()=>{const h=()=>document.documentElement.scrollHeight;let y=0;while(y<h()&&y<14000){y+=600;window.scrollTo(0,y);await new Promise(r=>setTimeout(r,250));}window.scrollTo(0,0);await new Promise(r=>setTimeout(r,800));});
}
(async()=>{
 const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,locale:'en-US'});
 const data={site,capturedAt:new Date().toISOString(),pages:{}};
 const p=await ctx.newPage();
 async function visit(name,url){
   log('visit',name,url);const rec={};
   try{const r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});rec.status=r&&r.status();}catch(e){rec.error=e.message;}
   await p.waitForTimeout(5000);await dismiss(p);
   rec.finalUrl=p.url();
   const bodyText=await p.evaluate(()=>document.body.innerText.slice(0,300));if(/captcha|access denied|are you a robot|blocked/i.test(bodyText))rec.blockedHint=bodyText;
   // header state at top
   rec.headerAtTop=await p.evaluate(()=>{const h=document.querySelector('header');if(!h)return null;const c=getComputedStyle(h);const under=document.elementsFromPoint(720,(h.getBoundingClientRect().bottom-5));return {bg:c.backgroundColor,color:c.color,bottom:Math.round(h.getBoundingClientRect().bottom),underTags:under.slice(0,6).map(e=>e.tagName+'.'+(e.className+'').slice(0,30))}});
   await p.screenshot({path:OUT+name+'-desktop.jpg',type:'jpeg',quality:70});
   log('scroll');await autoscroll(p);log('dismiss');await dismiss(p);log('extract');
   rec.data=await p.evaluate(extract);
   // after scroll header state
   await p.evaluate(()=>window.scrollTo(0,1500));await p.waitForTimeout(1200);
   rec.headerAfterScroll=await p.evaluate(()=>{const h=document.querySelector('header');if(!h)return null;const c=getComputedStyle(h);const r=h.getBoundingClientRect();return {bg:c.backgroundColor,color:c.color,top:Math.round(r.top),h:Math.round(r.height),position:c.position}});
   await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(800);
   log('full');await p.screenshot({path:OUT+name+'-full.jpg',type:'jpeg',quality:70,fullPage:true,timeout:120000}).catch(e=>{rec.fullErr=e.message});
   data.pages[name]=rec;return rec;
 }
 // HOME
 await visit('home',cfg.home);
 // mega menu
 try{
   const items=await p.evaluate(()=>{const hs=document.querySelector('header');return [...hs.querySelectorAll('nav a, nav button, button, a')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.top<160&&r.top>30&&(e.innerText||'').trim().length>1&&(e.innerText||'').trim().length<25}).map(e=>{const r=e.getBoundingClientRect();return {t:e.innerText.trim(),x:r.left+r.width/2,y:r.top+r.height/2}})});
   data.pages.home.topNav=items.map(i=>i.t);
   const mm=[];
   for(const it of items.slice(0,4)){
     await p.mouse.move(it.x,it.y);await p.waitForTimeout(1200);
     if(mm.length===0)await p.screenshot({path:OUT+'home-megamenu.jpg',type:'jpeg',quality:70});
     let panel=await p.evaluate(()=>{const hdr=document.querySelector('header');const els=[...document.querySelectorAll('a,h2,h3,h4,p,span')].filter(e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);return r.width>0&&r.top>100&&r.top<900&&c.visibility!=='hidden'&&parseFloat(c.opacity)>0&&(e.innerText||'').trim()&&e.children.length===0}).slice(0,80);return els.map(e=>(e.tagName==='A'?'':'['+e.tagName+'] ')+e.innerText.trim().replace(/\s+/g,' ').slice(0,40))});
     if(it.t.match(/^(Shop|Sports|Explore)$/)){ // On uses click
       await p.mouse.click(it.x,it.y);await p.waitForTimeout(1500);
       await p.screenshot({path:OUT+'home-megamenu-'+it.t.toLowerCase()+'.jpg',type:'jpeg',quality:70});
       panel=await p.evaluate(()=>[...document.querySelectorAll('a,h2,h3,h4,p,span,button')].filter(e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);return r.width>0&&r.top>100&&r.top<900&&r.left>=0&&r.left<1440&&c.visibility!=='hidden'&&parseFloat(c.opacity)>0&&(e.innerText||'').trim()&&e.children.length===0}).slice(0,90).map(e=>(e.tagName==='A'?'':'['+e.tagName+'] ')+e.innerText.trim().replace(/\s+/g,' ').slice(0,40)));
       await p.keyboard.press('Escape');await p.waitForTimeout(600);
     }
     mm.push({item:it.t,panel});
   }
   data.pages.home.megaMenu=mm;
   await p.mouse.move(700,600);await p.keyboard.press('Escape');
 }catch(e){log('mm err',e.message)}
 // CATEGORY
 const cat=await visit('category',cfg.category);
 // hover test on first product card
 try{
   const loc=p.locator('main a[href*="/products/"]:has(img) >> visible=true').first();
   await loc.scrollIntoViewIfNeeded();await p.waitForTimeout(1500);
   const snap=async()=>p.evaluate(()=>{const a=document.querySelector('a[href*="/products/"] img')?.closest('a');let card=a;for(let i=0;i<5&&card.parentElement;i++){if(/\$/.test(card.innerText))break;card=card.parentElement}return {imgs:[...card.querySelectorAll('img')].map(i=>{const c=getComputedStyle(i);return (i.currentSrc||i.src).split('?')[0].slice(-60)+' op='+c.opacity+' vis='+c.visibility+' w='+Math.round(i.getBoundingClientRect().width)}),buttons:[...card.querySelectorAll('button')].map(b=>{const c=getComputedStyle(b);return (b.innerText||b.getAttribute('aria-label')||'').trim().slice(0,30)+' op='+c.opacity+' vis='+c.visibility+' disp='+c.display})}});
   const before=await snap();
   const bb=await loc.boundingBox();await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(1500);
   const after=await snap();
   await p.screenshot({path:OUT+'category-card-hover.jpg',type:'jpeg',quality:70,clip:{x:Math.max(0,bb.x-20),y:Math.max(0,bb.y-20),width:Math.min(700,1440-bb.x+20),height:Math.min(900,bb.height+200)}}).catch(()=>{});
   data.pages.category.hoverTest={before,after};
 }catch(e){log('hover err',e.message);data.pages.category.hoverErr=e.message}
 // product url from category
 const purl=await p.evaluate(()=>{const as=[...document.querySelectorAll('a[href*="/products/"]')].filter(a=>a.querySelector('img')&&!/gift/i.test(a.href));return as[2]?as[2].href:(as[0]&&as[0].href)});
 log('product',purl);
 // PRODUCT
 await visit('product',purl);
 data.pages.product.pdp=await p.evaluate(()=>{
   const vis=el=>{const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none';};
   const rgb2hex=c=>{const m=c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/);return m?'#'+[m[1],m[2],m[3]].map(x=>(+x|0).toString(16).padStart(2,'0')).join(''):c};
   const h1=document.querySelector('h1');const r=h1?h1.getBoundingClientRect():null;
   const o={h1:h1?{text:h1.innerText.trim(),x:Math.round(r.left),y:Math.round(r.top+scrollY),w:Math.round(r.width)}:null};
   const price=[...document.querySelectorAll('[class*="price" i], [data-testid*="price" i]')].filter(vis)[0];if(price){const pr=price.getBoundingClientRect();const c=getComputedStyle(price);o.price={text:price.innerText.trim().slice(0,40),x:Math.round(pr.left),y:Math.round(pr.top+scrollY),font:c.fontFamily.split(',')[0]+' '+c.fontSize+' '+c.fontWeight,color:rgb2hex(c.color)};}
   const imgs=[...document.querySelectorAll('main img, img')].filter(i=>{const b=i.getBoundingClientRect();return b.width>250&&b.left<900}).slice(0,12);
   o.galleryImgs=imgs.map(i=>{const b=i.getBoundingClientRect();return {x:Math.round(b.left),y:Math.round(b.top+scrollY),w:Math.round(b.width),h:Math.round(b.height),ratio:(b.width/b.height).toFixed(3)}});
   if(imgs[0]){let g=imgs[0].parentElement;for(let i=0;i<8&&g;i++){const c=getComputedStyle(g);if(c.display.includes('grid')||c.overflowX==='auto'||c.overflowX==='scroll'||/swiper|carousel|slider|gallery/i.test(g.className+'')){o.galleryContainer={cls:(g.className+'').slice(0,100),display:c.display,cols:c.gridTemplateColumns,gap:c.gap,overflowX:c.overflowX,w:Math.round(g.getBoundingClientRect().width),pos:c.position};break;}g=g.parentElement;}}
   const btn=[...document.querySelectorAll('button')].filter(b=>vis(b)&&/add to (bag|cart)|select (a )?size|add/i.test(b.innerText))[0];
   if(btn){const c=getComputedStyle(btn);const b=btn.getBoundingClientRect();o.atc={text:btn.innerText.trim(),x:Math.round(b.left),y:Math.round(b.top+scrollY),w:Math.round(b.width),h:Math.round(b.height),bg:rgb2hex(c.backgroundColor),color:rgb2hex(c.color),radius:c.borderRadius,padding:c.padding,font:c.fontFamily.split(',')[0]+' '+c.fontSize+' '+c.fontWeight+' '+c.textTransform+' ls '+c.letterSpacing,border:c.border};}
   // size buttons
   const sizeBtns=[...document.querySelectorAll('button,label,[role="radio"],input[type=radio]+label')].filter(b=>vis(b)&&/^(XXS|XS|S|M|L|XL|2X|3X|4X|XXL|\d{1,2}(\.5)?|[0-9]{2}[A-H]{1,2})$/i.test((b.innerText||'').trim()));
   o.sizes=sizeBtns.slice(0,15).map(b=>{const c=getComputedStyle(b);const r=b.getBoundingClientRect();return {t:b.innerText.trim(),w:Math.round(r.width),h:Math.round(r.height),radius:c.borderRadius,border:c.border,bg:rgb2hex(c.backgroundColor),font:c.fontSize+' '+c.fontWeight}});
   if(sizeBtns[0]){let g=sizeBtns[0].parentElement;for(let i=0;i<3&&g;i++){const c=getComputedStyle(g);if(c.display.includes('grid')||c.display.includes('flex')){o.sizeGrid={display:c.display,cols:c.gridTemplateColumns,gap:c.gap};break;}g=g.parentElement;}}
   const sw=[...document.querySelectorAll('[class*="swatch" i], [aria-label*="color" i], [aria-label*="colour" i], [data-testid*="color" i]')].filter(vis);
   o.swatches=sw.slice(0,8).map(s=>{const c=getComputedStyle(s);const r=s.getBoundingClientRect();return {tag:s.tagName,cls:(s.className+'').slice(0,60),label:(s.getAttribute('aria-label')||s.title||'').slice(0,40),w:Math.round(r.width),h:Math.round(r.height),radius:c.borderRadius,border:c.border}});o.swatchCount=sw.length;
   const txt=document.body.innerText;
   o.keywords={sizeGuide:/size guide|size chart|sizing/i.test(txt),fit:(txt.match(/[^\n]*(fits? (true|small|large)|true to size|model is|model wears|runs (small|large))[^\n]*/i)||[''])[0].slice(0,160),reviews:(txt.match(/[^\n]*\breviews?\b[^\n]*/i)||[''])[0].slice(0,120),delivery:(txt.match(/[^\n]*(free (shipping|delivery|returns)|delivery|ships)[^\n]*/i)||[''])[0].slice(0,160),afterpay:/afterpay|klarna|affirm|shop pay|installments/i.test(txt),recs:(txt.match(/[^\n]*(you may also like|complete the look|recommended|pairs well|similar|wear it with|shop the look|recently viewed)[^\n]*/ig)||[]).slice(0,5)};
   o.reviewWidgets={yotpo:!!document.querySelector('[class*="yotpo" i]'),bazaar:!!document.querySelector('[data-bv-show],[class*="bv-" i]'),okendo:!!document.querySelector('[class*="okendo" i]'),powerReviews:!!document.querySelector('[class*="pr-" i][id*="pr-"]'),stamped:!!document.querySelector('[class*="stamped" i]'),junip:!!document.querySelector('[class*="junip" i]')};
   // right column text
   if(h1){let col=h1;for(let i=0;i<6&&col.parentElement;i++){col=col.parentElement;if(col.getBoundingClientRect().height>500)break;}o.infoColumn={w:Math.round(col.getBoundingClientRect().width),x:Math.round(col.getBoundingClientRect().left),pos:getComputedStyle(col).position,top:getComputedStyle(col).top,text:col.innerText.trim().replace(/\n{2,}/g,'\n').slice(0,2500)};}
   return o;
 });
 // sticky ATC after scrolling
 await p.evaluate(()=>window.scrollTo(0,1800));await p.waitForTimeout(1500);
 await p.screenshot({path:OUT+'product-scrolled.jpg',type:'jpeg',quality:70});
 data.pages.product.stickyAfterScroll=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const c=getComputedStyle(e);const r=e.getBoundingClientRect();return (c.position==='fixed'||c.position==='sticky')&&r.width>0&&r.height>0&&r.top<900&&r.bottom>0}).slice(0,20).map(e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).position+' '+e.tagName+'.'+(e.className+'').slice(0,40)+' top='+Math.round(r.top)+' h='+Math.round(r.height)+' w='+Math.round(r.width)+' :: '+(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,80)}));
 // ABOUT
 await visit('about',cfg.about);
 // MOBILE
 const mctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'en-US',userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'});
 const mp=await mctx.newPage();
 for(const [n,u] of [['home',cfg.home],['product',purl]]){
   try{await mp.goto(u,{waitUntil:'domcontentloaded',timeout:60000});}catch(e){}
   await mp.waitForTimeout(6000);await dismiss(mp);
   await mp.screenshot({path:OUT+n+'-mobile.jpg',type:'jpeg',quality:70});
   data.pages[n].mobile=await mp.evaluate(()=>{const h=document.querySelector('header');const h1=document.querySelector('h1');return {header:h?Math.round(h.getBoundingClientRect().height):null,h1:h1?getComputedStyle(h1).fontSize:null,docH:document.documentElement.scrollHeight}});
 }
 fs.writeFileSync(OUT+'data.json',JSON.stringify(data,null,1));
 log('done');await b.close();
})();
