const {chromium}=require('playwright');const fs=require('fs');const O='/home/user/efilym-research/inspo/ordinary/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});const res={};
await p.goto('https://theordinary.com/en-us',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(5000);await p.click('.js-cookie_consent-btn').catch(()=>{});await p.keyboard.press('Escape');
await p.evaluate(async()=>{for(let y=0;y<5000;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,200))}scrollTo(0,0)});
res.homeSections=await p.evaluate(()=>{const root=document.querySelector('.amplience_homepage');let kids=[...root.children];while(kids.length<3&&kids[0])kids=[...kids[0].children];
 return kids.filter(e=>e.getBoundingClientRect().height>40).map(e=>{const s=getComputedStyle(e);return{cls:(e.className+'').slice(0,80),h:Math.round(e.getBoundingClientRect().height),pt:s.paddingTop,pb:s.paddingBottom,mt:s.marginTop,mb:s.marginBottom,bg:s.backgroundColor,heads:[...e.querySelectorAll('h1,h2,h3')].slice(0,3).map(h=>h.innerText.trim().slice(0,60)+' ['+getComputedStyle(h).fontSize+'/'+getComputedStyle(h).fontWeight+']'),text:e.innerText.trim().replace(/\s+/g,' ').slice(0,200),video:e.querySelectorAll('video').length,swiper:!!e.querySelector('.swiper,.slick-slider')}})});
res.btnsHome=await p.evaluate(()=>[...document.querySelectorAll('.amplience_homepage a, .amplience_homepage button')].filter(e=>{const s=getComputedStyle(e);return e.offsetHeight>30&&(s.borderTopStyle!='none'||s.backgroundColor!='rgba(0, 0, 0, 0)')}).slice(0,8).map(e=>{const s=getComputedStyle(e);return {t:e.innerText.trim().slice(0,30),h:e.offsetHeight,w:e.offsetWidth,pad:s.padding,radius:s.borderRadius,border:s.borderTop,bg:s.backgroundColor,color:s.color,size:s.fontSize,weight:s.fontWeight,tt:s.textTransform,ls:s.letterSpacing,font:s.fontFamily.slice(0,20),trans:s.transition}}));
// marquee
res.marquee=await p.evaluate(()=>[...document.querySelectorAll('[class*=marquee],[class*=ticker]')].slice(0,3).map(e=>({cls:e.className+'',text:e.innerText.trim().slice(0,150),anim:getComputedStyle(e).animation})));
// mega menu
const nav=p.locator('text=Skincare').first();await nav.hover().catch(()=>{});await p.waitForTimeout(1500);
await p.screenshot({path:O+'home-megamenu.jpg',type:'jpeg',quality:70});
res.mega=await p.evaluate(()=>{const m=[...document.querySelectorAll('.dropdown-menu, [class*=mega], [class*=flyout], [class*=subnav]')].find(e=>e.offsetHeight>200&&e.getBoundingClientRect().top<300);return m?{cls:m.className+'',h:m.offsetHeight,text:m.innerText.trim().replace(/\n+/g,' / ').slice(0,1200)}:null});
await p.mouse.move(700,850);await p.waitForTimeout(500);
// category
await p.goto('https://theordinary.com/en-us/category/skincare/serums',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(5000);await p.keyboard.press('Escape');
res.tile=await p.evaluate(()=>{const t=document.querySelector('.product-tile');const img=t.querySelector('img');const r=img.getBoundingClientRect();const ib=img.closest('div,a').getBoundingClientRect();
 const parts=[...t.querySelectorAll('*')].filter(e=>e.offsetHeight>0&&[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())).map(e=>{const s=getComputedStyle(e);return e.tagName+'.'+(e.className+'').split(' ')[0]+' ['+s.fontSize+'/'+s.fontWeight+' '+s.color+' '+s.textTransform+' bg:'+s.backgroundColor+' r:'+s.borderRadius+' b:'+s.borderTop+' h:'+e.offsetHeight+'] '+e.innerText.trim().slice(0,50)});
 const imgs=t.querySelectorAll('img').length;const wrap=t.querySelector('.image-container, [class*=image]');const ws=wrap&&getComputedStyle(wrap);
 return {imgW:Math.round(r.width),imgH:Math.round(r.height),wrapW:wrap&&wrap.offsetWidth,wrapH:wrap&&wrap.offsetHeight,wrapBg:ws&&ws.backgroundColor,imgs,parts,grid:getComputedStyle(t.closest('.row, .product-grid, [class*=grid]')||document.body).display,
 filters:[...document.querySelectorAll('.refinement, [class*=filter] button, .sort-order, select')].filter(e=>e.offsetHeight>0).slice(0,12).map(e=>e.innerText.trim().replace(/\s+/g,' ').slice(0,60))}});
const tile=p.locator('.product-tile').first();await tile.scrollIntoViewIfNeeded();await p.waitForTimeout(800);
const box=await tile.boundingBox();await p.screenshot({path:O+'card-default.jpg',type:'jpeg',quality:70,clip:{x:box.x-10,y:box.y-10,width:Math.min(box.width*2+60,1400),height:box.height+20}});
await tile.hover();await p.waitForTimeout(1200);
await p.screenshot({path:O+'card-hover.jpg',type:'jpeg',quality:70,clip:{x:box.x-10,y:box.y-10,width:Math.min(box.width*2+60,1400),height:box.height+20}});
res.tileHover=await p.evaluate(()=>{const t=document.querySelector('.product-tile');return [...t.querySelectorAll('img')].map(i=>({src:i.currentSrc.slice(-60),op:getComputedStyle(i).opacity,vis:getComputedStyle(i).visibility,tr:getComputedStyle(i).transform}))});
// product mobile sticky atc + accordions on mobile
fs.writeFileSync(O+'extra.json',JSON.stringify(res,null,1));console.log(JSON.stringify(res,null,1).slice(0,9000));await b.close();})();
