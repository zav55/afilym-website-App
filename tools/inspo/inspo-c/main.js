const {chromium}=require('playwright');const fs=require('fs');
const OUT='/home/user/efilym-research/inspo/ordinary/';
const B='https://theordinary.com/en-us';
const pages=[['home',B],['category',B+'/category/skincare/serums'],['product',B+'/niacinamide-10-zinc-1-serum-100436.html'],['regimen',B+'/regimen-builder.html'],['about',B+'/about-us.html']];
async function dismiss(p){for(let i=0;i<3;i++){await p.keyboard.press('Escape').catch(()=>{});
 for(const s of ['#onetrust-accept-btn-handler','button:has-text("Accept All")','button:has-text("Accept")','[aria-label*="lose" i]:visible','button:has-text("No thanks")','.modal.show .close','button.close:visible']){
  const els=await p.$$(s).catch(()=>[]);for(const e of els){if(await e.isVisible().catch(()=>false)){await e.click({timeout:1500}).catch(()=>{});await p.waitForTimeout(400);}}}}}
async function scroll(p){await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}window.scrollTo(0,0);});await p.waitForTimeout(1200);}
const extract=()=>{const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!='hidden'&&s.display!='none'};
 const st=(e)=>{if(!e)return null;const s=getComputedStyle(e);return {tag:e.tagName,cls:(e.className+'').slice(0,80),text:(e.innerText||'').trim().slice(0,60),font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lh:s.lineHeight,ls:s.letterSpacing,tt:s.textTransform,color:s.color,bg:s.backgroundColor,radius:s.borderRadius,border:s.border,h:Math.round(e.getBoundingClientRect().height),w:Math.round(e.getBoundingClientRect().width),pad:s.padding}};
 const first=sel=>[...document.querySelectorAll(sel)].find(vis);
 const all=sel=>[...document.querySelectorAll(sel)].filter(vis);
 const els=[...document.querySelectorAll('body *')].filter(vis);
 const bg={},col={},fonts={};els.forEach(e=>{const s=getComputedStyle(e);if(s.backgroundColor!='rgba(0, 0, 0, 0)')bg[s.backgroundColor]=(bg[s.backgroundColor]||0)+1;if(e.childNodes&&[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())){col[s.color]=(col[s.color]||0)+1;fonts[s.fontFamily+' | '+s.fontSize+' | '+s.fontWeight]=(fonts[s.fontFamily+' | '+s.fontSize+' | '+s.fontWeight]||0)+1;}});
 const top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);
 const header=first('header')||first('.header');const hs=header&&getComputedStyle(header);
 const fixedEls=els.filter(e=>{const p=getComputedStyle(e).position;return (p=='sticky'||p=='fixed')&&e.getBoundingClientRect().height>20}).slice(0,10).map(e=>({tag:e.tagName,cls:(e.className+'').slice(0,80),pos:getComputedStyle(e).position,top:getComputedStyle(e).top,h:Math.round(e.getBoundingClientRect().height),text:(e.innerText||'').trim().slice(0,60)}));
 const sections=[...document.querySelectorAll('main > *, #maincontent > *, .experience-region > *, main section')].filter(vis).filter(e=>e.getBoundingClientRect().height>60).slice(0,40).map(e=>{const s=getComputedStyle(e);return{tag:e.tagName,cls:(e.className+'').slice(0,90),h:Math.round(e.getBoundingClientRect().height),pt:s.paddingTop,pb:s.paddingBottom,mt:s.marginTop,bg:s.backgroundColor,heading:(e.querySelector('h1,h2,h3')||{}).innerText?.trim().slice(0,80),text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,160)}});
 const widths={};els.forEach(e=>{const s=getComputedStyle(e);if(s.maxWidth!='none'&&s.maxWidth.endsWith('px'))widths[s.maxWidth]=(widths[s.maxWidth]||0)+1});
 const footer=first('footer');
 const footCols=footer?[...footer.querySelectorAll('ul, .footer-item, .col, [class*=column]')].filter(vis).slice(0,20).map(u=>(u.innerText||'').trim().replace(/\n+/g,' / ').slice(0,300)):[];
 const lib={gsap:!!window.gsap,ScrollTrigger:!!window.ScrollTrigger,lenis:!!window.lenis||!!document.querySelector('.lenis,[data-lenis]'),swiper:!!window.Swiper||!!document.querySelector('.swiper,.swiper-container'),slick:!!document.querySelector('.slick-slider'),jQuery:!!window.jQuery,jqv:window.jQuery&&window.jQuery.fn&&window.jQuery.fn.jquery,next:!!window.__NEXT_DATA__,react:!!document.querySelector('[data-reactroot]')||!!window.React,vue:!!window.Vue,SFCC:/demandware|dwfrm|Sites-/.test(document.documentElement.innerHTML.slice(0,400000)),aos:!!document.querySelector('[data-aos]'),bazaarvoice:!!window.$BV||!!document.querySelector('[data-bv-show],#BVRRContainer,[class*=bv_]'),yotpo:!!window.yotpo,klaviyo:!!window.klaviyo,onetrust:!!window.OneTrust,videos:all('video').length,iframes:[...document.querySelectorAll('iframe')].map(i=>i.src.slice(0,80)).slice(0,8),marquee:!!document.querySelector('marquee,[class*=marquee],[class*=ticker]')};
 const scripts=[...document.scripts].map(s=>s.src).filter(Boolean).map(s=>s.replace(/\?.*/,'')).slice(0,60);
 return {url:location.href,title:document.title,docH:document.body.scrollHeight,
  h1:st(first('h1')),h2:st(first('h2')),h3:st(first('h3')),body:st(document.body),p:st(first('main p')),nav:st(first('header nav a, .navbar a, nav a')),navLinks:all('header nav a, .navbar-nav > li > a, .nav-link').slice(0,15).map(a=>a.innerText.trim()).filter(Boolean),
  buttons:all('button, .btn, a.btn, [class*=button]').filter(b=>(b.innerText||'').trim()).slice(0,14).map(st),
  inputs:all('input:not([type=hidden]), select').slice(0,5).map(st),
  cards:all('.product-tile, [class*=product-tile], [class*=productTile], .product').slice(0,3).map(st),
  topBg:top(bg,12),topColor:top(col,12),topFonts:top(fonts,15),maxWidths:top(widths,8),
  header:header&&{h:Math.round(header.getBoundingClientRect().height),pos:hs.position,bg:hs.backgroundColor,cls:(header.className+'').slice(0,80)},fixedEls,
  announcement:all('[class*=banner], [class*=announcement], [class*=promo]').slice(0,6).map(e=>(e.innerText||'').trim().slice(0,150)).filter(Boolean),
  sections,footerCols:footCols,footerText:footer&&(footer.innerText||'').trim().replace(/\n+/g,' / ').slice(0,2500),lib,scripts,
  cssVars:(()=>{const r=getComputedStyle(document.documentElement);const out={};for(const sh of document.styleSheets){try{for(const ru of sh.cssRules){if(ru.selectorText==':root'){for(const p of ru.style){if(p.startsWith('--'))out[p]=r.getPropertyValue(p).trim()}}}}catch(e){}}return Object.fromEntries(Object.entries(out).slice(0,120))})(),
  transitions:top(els.reduce((o,e)=>{const t=getComputedStyle(e).transition;if(t&&t!='all 0s ease 0s'&&!t.startsWith('all 0s'))o[t]=(o[t]||0)+1;return o},{}),8),
  fontFaces:[...document.fonts].map(f=>f.family+' '+f.weight+' '+f.status).filter((v,i,a)=>a.indexOf(v)==i).slice(0,30)
 }};
(async()=>{const b=await chromium.launch();const data={};
 for(const [name,url] of pages){const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1});const p=await ctx.newPage();
  try{const r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(5000);await dismiss(p);await scroll(p);await dismiss(p);
   await p.screenshot({path:OUT+name+'-desktop.jpg',type:'jpeg',quality:70});
   await p.screenshot({path:OUT+name+'-full.jpg',type:'jpeg',quality:70,fullPage:true});
   data[name]=await p.evaluate(extract);data[name].status=r.status();
   fs.writeFileSync(OUT+name+'.html',await p.content());
  }catch(e){data[name]={error:e.message}}console.log(name,'done');await ctx.close();}
 for(const name of ['home','product']){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});const p=await ctx.newPage();
  await p.goto(pages.find(x=>x[0]==name)[1],{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(5000);await dismiss(p);await p.waitForTimeout(800);
  await p.screenshot({path:OUT+name+'-mobile.jpg',type:'jpeg',quality:70});await ctx.close();}
 fs.writeFileSync(OUT+'data.json',JSON.stringify(data,null,1));await b.close();})();
