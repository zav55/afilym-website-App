// in-page extraction function (serialized)
module.exports = function extract(kind){
  const vis = el => { const r=el.getBoundingClientRect(); const s=getComputedStyle(el); return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&parseFloat(s.opacity)>0; };
  const hex = c => { const m=c&&c.match(/rgba?\(([^)]+)\)/); if(!m) return c; const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); if(p.length>3&&p[3]===0) return 'transparent'; const h='#'+p.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''); return p.length>3&&p[3]<1? h+' a'+p[3]:h; };
  const txt = el => (el.innerText||'').trim().replace(/\s+/g,' ');
  const typo = el => { const s=getComputedStyle(el); return {text:txt(el).slice(0,60), fontFamily:s.fontFamily, fontSize:s.fontSize, fontWeight:s.fontWeight, lineHeight:s.lineHeight, letterSpacing:s.letterSpacing, textTransform:s.textTransform, color:hex(s.color)}; };
  const firstVis = sel => [...document.querySelectorAll(sel)].filter(vis).filter(e=>txt(e));
  const out = {url:location.href, title:document.title};
  // typography
  const T={};
  const sels={h1:'h1',h2:'h2',h3:'h3',body:'body',p:'main p, p',nav:'header nav a, header a, [class*=header] nav a',button:'button, a[class*=btn], a[class*=button], [class*=Button]',footerLink:'footer a',price:'[class*=price]',input:'input[type=email], input[type=text], input[type=search]'};
  for(const [k,s] of Object.entries(sels)){ const els=(k==='body'?[document.body]:firstVis(s)).slice(0,k==='h2'||k==='button'?6:3); T[k]=els.map(typo); }
  out.typography=T;
  { const big=[]; for(const e of [...document.querySelectorAll('body *')]){ if(!vis(e)) continue; if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>2)) continue; const st=getComputedStyle(e); const r=e.getBoundingClientRect(); big.push({fs:parseFloat(st.fontSize),x:Math.round(r.left),y:Math.round(r.top+scrollY),...typo(e)}); }
    big.sort((a,b)=>b.fs-a.fs); const seenT=new Set(); out.largestText=big.filter(b=>{if(seenT.has(b.text))return false;seenT.add(b.text);return true}).slice(0,14);
    out.textLeftEdges=Object.entries(big.reduce((m,b)=>{m[b.x]=(m[b.x]||0)+1;return m},{})).sort((a,b)=>b[1]-a[1]).slice(0,6); }
  // font family census
  const ff={}, fs={};
  const all=[...document.querySelectorAll('body *')].filter(e=>!['SCRIPT','STYLE','NOSCRIPT','SVG','PATH'].includes(e.tagName.toUpperCase()));
  const visAll=all.filter(vis).slice(0,8000);
  const bg={}, col={}, bgArea={};
  for(const e of visAll){ const s=getComputedStyle(e);
    const direct=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    if(direct){ ff[s.fontFamily]=(ff[s.fontFamily]||0)+1; const k=s.fontSize+'/'+s.fontWeight; fs[k]=(fs[k]||0)+1; const c=hex(s.color); col[c]=(col[c]||0)+1; }
    const b=hex(s.backgroundColor); if(b!=='transparent'){ bg[b]=(bg[b]||0)+1; const r=e.getBoundingClientRect(); bgArea[b]=(bgArea[b]||0)+Math.round(r.width*r.height/1000);} }
  const top=(o,n=12)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);
  out.fontFamilies=top(ff,8); out.fontSizeWeight=top(fs,15); out.textColors=top(col); out.bgColorsByCount=top(bg); out.bgColorsByArea=top(bgArea);
  // css vars
  const vars={}; try{ for(const ss of document.styleSheets){ let rules; try{rules=ss.cssRules}catch(e){continue} for(const r of rules){ if(r.selectorText===':root'||r.selectorText===':root, :host'||r.selectorText==='html'||r.selectorText===':root,:host'){ for(const p of r.style){ if(p.startsWith('--')&&Object.keys(vars).length<150) vars[p]=r.style.getPropertyValue(p).trim(); } } } } }catch(e){}
  out.rootCssVars=vars;
  // font-face
  const faces=new Set(); try{ document.fonts.forEach(f=>faces.add(f.family.replace(/"/g,'')+' '+f.weight+' '+f.style+' '+f.status)); }catch(e){} out.fontFaces=[...faces].slice(0,40);
  // buttons
  const btns=[...document.querySelectorAll('button, a[class*=btn], a[class*=button], a[class*=Button], input[type=submit]')].filter(vis).filter(e=>txt(e)&&txt(e).length<40);
  const bset={}; for(const e of btns){ const s=getComputedStyle(e); const r=e.getBoundingClientRect(); const k=[Math.round(r.height),s.padding,s.borderRadius,hex(s.backgroundColor),hex(s.color),s.borderTopWidth+' '+s.borderTopStyle+' '+hex(s.borderTopColor),s.fontSize,s.fontWeight,s.textTransform,s.letterSpacing].join(' | '); if(!bset[k]) bset[k]={count:0,example:txt(e).slice(0,30),height:Math.round(r.height),width:Math.round(r.width),padding:s.padding,radius:s.borderRadius,bg:hex(s.backgroundColor),color:hex(s.color),border:s.borderTopWidth+' '+s.borderTopStyle+' '+hex(s.borderTopColor),font:s.fontFamily.split(',')[0]+' '+s.fontSize+' '+s.fontWeight,transform:s.textTransform,ls:s.letterSpacing}; bset[k].count++; }
  out.buttons=Object.values(bset).sort((a,b)=>b.count-a.count).slice(0,12);
  out.inputs=[...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), select, textarea')].filter(vis).slice(0,5).map(e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return {type:e.type,placeholder:e.placeholder,height:Math.round(r.height),radius:s.borderRadius,border:s.border,bg:hex(s.backgroundColor),font:s.fontFamily.split(',')[0]+' '+s.fontSize}});
  // max widths
  const mw={}; for(const e of visAll){ const s=getComputedStyle(e); if(s.maxWidth!=='none'&&s.maxWidth.endsWith('px')&&parseFloat(s.maxWidth)>600){ mw[s.maxWidth]=(mw[s.maxWidth]||0)+1; } } out.maxWidths=top(mw,8);
  // header
  const hdr=document.querySelector('header')||document.querySelector('[class*=header]');
  if(hdr){ const s=getComputedStyle(hdr); const r=hdr.getBoundingClientRect(); out.header={tag:hdr.tagName,cls:hdr.className.toString().slice(0,100),height:Math.round(r.height),top:Math.round(r.top),position:s.position,bg:hex(s.backgroundColor),zIndex:s.zIndex};
    // parents sticky?
    let p=hdr, chain=[]; while(p&&p!==document.body){ const ps=getComputedStyle(p); if(ps.position!=='static') chain.push(p.tagName+'.'+p.className.toString().split(' ')[0]+':'+ps.position+' bg '+hex(ps.backgroundColor)); p=p.parentElement;} out.header.positionChain=chain;
    out.navTopLevel=[...hdr.querySelectorAll('nav a, nav button, [class*=nav] a, [class*=menu] > li > a, [class*=menu] > li > button')].filter(vis).map(txt).filter(t=>t&&t.length<40).filter((v,i,a)=>a.indexOf(v)===i).slice(0,25);
  }
  const ann=[...document.querySelectorAll('[class*=announcement], [class*=Announcement], [id*=announcement], [class*=promo-bar], [class*=topbar], [class*=top-bar]')].filter(vis);
  out.announcement=ann.slice(0,3).map(e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return {cls:e.className.toString().slice(0,80),text:txt(e).slice(0,200),height:Math.round(r.height),bg:hex(s.backgroundColor),color:hex(s.color),font:s.fontFamily.split(',')[0]+' '+s.fontSize+' '+s.fontWeight+' '+s.textTransform+' ls '+s.letterSpacing}});
  // sections
  const main=document.querySelector('main')||document.body;
  let secs=[...main.children]; if(secs.length<3){ const inner=secs.find(e=>e.children.length>3); if(inner) secs=[...inner.children]; }
  // flatten shopify-section wrappers
  out.sections=secs.filter(vis).map(e=>{ const r=e.getBoundingClientRect(); const s=getComputedStyle(e); const inner=e.firstElementChild?getComputedStyle(e.firstElementChild):null; const sy=window.scrollY;
    return {tag:e.tagName, id:e.id.slice(0,60), cls:e.className.toString().slice(0,90), top:Math.round(r.top+sy), height:Math.round(r.height), bg:hex(s.backgroundColor), innerBg:inner?hex(inner.backgroundColor):null, padding:s.paddingTop+' / '+s.paddingBottom, innerPadding:inner?inner.paddingTop+' / '+inner.paddingBottom:null, margin:s.marginTop+' / '+s.marginBottom,
      headings:[...e.querySelectorAll('h1,h2,h3,[class*=heading],[class*=title]')].filter(vis).map(txt).filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).slice(0,4).map(t=>t.slice(0,70)),
      ctas:[...e.querySelectorAll('a,button')].filter(vis).map(txt).filter(t=>t&&t.length<25).filter((v,i,a)=>a.indexOf(v)===i).slice(0,5),
      imgs:e.querySelectorAll('img').length, videos:e.querySelectorAll('video').length, productLinks:new Set([...e.querySelectorAll('a[href*="/products/"]')].map(a=>a.getAttribute('href').split('?')[0])).size,
      swiper:!!e.querySelector('.swiper, .swiper-wrapper, .splide, .slick-slider, .flickity-enabled, [class*=carousel], [class*=slider]'),
      text:txt(e).slice(0,160)}; });
  // footer
  const ft=document.querySelector('footer')||document.querySelector('[class*=footer]');
  if(ft){ const s=getComputedStyle(ft); out.footer={bg:hex(s.backgroundColor),color:hex(s.color),height:Math.round(ft.getBoundingClientRect().height),columns:[]};
    const lists=[...ft.querySelectorAll('ul, [class*=column], [class*=col]')].filter(u=>u.querySelectorAll('a').length>=2&&u.querySelectorAll('ul').length===0);
    const seen=new Set();
    for(const u of lists){ let h=null, p=u; for(let i=0;i<3&&p&&!h;i++){ let sib=p.previousElementSibling; if(sib&&txt(sib)&&txt(sib).length<40) h=txt(sib); p=p.parentElement; }
      const links=[...u.querySelectorAll('a')].map(a=>txt(a)||a.getAttribute('aria-label')).filter(Boolean); const k=links.join('|'); if(seen.has(k)) continue; seen.add(k); out.footer.columns.push({heading:h,links:links.slice(0,20)}); }
    out.footer.text=txt(ft).slice(0,600);
  }
  // tech
  const scripts=[...document.scripts].map(s=>s.src).filter(Boolean);
  const html=document.documentElement.outerHTML;
  out.tech={gsap:!!window.gsap||/gsap/i.test(scripts.join(' ')), scrollTrigger:!!window.ScrollTrigger, lenis:!!window.Lenis||document.documentElement.className.includes('lenis')||/lenis/i.test(scripts.join(' ')), locomotive:/locomotive/i.test(html), swiper:!!window.Swiper||!!document.querySelector('.swiper,.swiper-container'), splide:!!window.Splide||!!document.querySelector('.splide'), slick:!!document.querySelector('.slick-slider'), flickity:!!document.querySelector('.flickity-enabled'), framer:/framer-motion|data-framer/i.test(html), lottie:!!window.lottie||!!window.bodymovin||!!document.querySelector('lottie-player,dotlottie-player'), three:!!window.THREE||/three(\.min)?\.js/i.test(scripts.join(' ')), shopify:!!window.Shopify, shopifyTheme:window.Shopify&&window.Shopify.theme?JSON.stringify(window.Shopify.theme).slice(0,200):null, nextjs:!!window.__NEXT_DATA__||!!document.querySelector('#__next')||!!window.next, nuxt:!!window.__NUXT__, react:!!document.querySelector('[data-reactroot]')||!!window.React||Object.keys(document.querySelector('body')||{}).some(k=>k.startsWith('__react')), hydrogen:/hydrogen|oxygen/i.test(html.slice(0,20000)), aos:!!document.querySelector('[data-aos]'), alpine:!!window.Alpine, jquery:!!window.jQuery, klaviyo:/klaviyo/i.test(scripts.join(' ')), yotpo:/yotpo/i.test(html), okendo:/okendo/i.test(html), bazaarvoice:/bazaarvoice/i.test(html), powerreviews:/powerreviews/i.test(html), judgeme:/judge\.me|jdgm/i.test(html), stamped:/stamped\.io/i.test(html), algolia:/algolia/i.test(html), searchspring:/searchspring/i.test(html), constructor:/constructor\.io|cnstrc/i.test(html), rivo:/rivo/i.test(html), globale:/global-e/i.test(html), nosto:/nosto/i.test(html), rebuy:/rebuy/i.test(html)};
  out.scriptHosts=[...new Set(scripts.map(s=>{try{return new URL(s).host}catch(e){return s}}))].slice(0,60);
  out.videos=[...document.querySelectorAll('video')].slice(0,10).map(v=>({autoplay:v.autoplay,muted:v.muted,loop:v.loop,playsinline:v.playsInline,poster:!!v.poster,src:(v.currentSrc||v.src||(v.querySelector('source')||{}).src||'').slice(0,120),w:Math.round(v.getBoundingClientRect().width),h:Math.round(v.getBoundingClientRect().height),paused:v.paused}));
  out.iframes=[...document.querySelectorAll('iframe')].map(f=>(f.src||'').slice(0,80)).filter(Boolean).slice(0,10);
  const anims={}; for(const e of visAll){ const s=getComputedStyle(e); if(s.animationName&&s.animationName!=='none'){ anims[s.animationName+' '+s.animationDuration]=(anims[s.animationName+' '+s.animationDuration]||0)+1; } } out.cssAnimations=top(anims,15);
  const tr={}; for(const e of visAll){ const s=getComputedStyle(e); if(s.transitionProperty!=='all'||s.transitionDuration!=='0s'){ if(s.transitionDuration!=='0s'){ const k=s.transitionProperty.slice(0,40)+' '+s.transitionDuration+' '+s.transitionTimingFunction; tr[k]=(tr[k]||0)+1; } } } out.transitions=top(tr,12);
  out.marquee=[...document.querySelectorAll('[class*=marquee],[class*=Marquee],[class*=ticker],[class*=scrolling-text],marquee')].slice(0,3).map(e=>({cls:e.className.toString().slice(0,80),text:txt(e).slice(0,150)}));
  out.revealAttrs=[...new Set([...document.querySelectorAll('[data-aos],[data-animate],[data-scroll],[class*=reveal],[class*=fade-in],[class*=animate],[class*=in-view],[class*=inview]')].map(e=>(e.className.toString().match(/\S*(reveal|fade|animate|in-?view)\S*/i)||[''])[0]+[...e.attributes].filter(a=>/data-(aos|animate|scroll)/.test(a.name)).map(a=>a.name+'='+a.value).join(',')))].slice(0,20);
  out.ioCount=window.__ioCount||0;
  // product cards
  const plinks=[...document.querySelectorAll('a[href*="/products/"]')].filter(vis).filter(a=>a.querySelector('img')||a.closest('li,article,[class*=card],[class*=product-item],[class*=ProductCard],[class*=tile]')?.querySelector('img'));
  const cards=[]; const cs=new Set();
  for(const a of plinks){ let c=a.closest('[class*=card],[class*=Card],[class*=product-item],[class*=product-tile],[class*=ProductTile],[class*=tile],li,article'); if(!c||cs.has(c)) continue; if(c.getBoundingClientRect().width>700) continue; cs.add(c); cards.push(c); if(cards.length>=4) break; }
  out.productCards=cards.map(c=>{ const r=c.getBoundingClientRect(); const s=getComputedStyle(c); const imgs=[...c.querySelectorAll('img')]; const im=imgs.find(vis)||imgs[0]; const ir=im?im.getBoundingClientRect():null;
    const imgBox=im?(im.closest('[class*=media],[class*=image],[class*=Image],picture')||im):null; const ib=imgBox?imgBox.getBoundingClientRect():null;
    return {cls:c.className.toString().slice(0,100), w:Math.round(r.width), h:Math.round(r.height), bg:hex(s.backgroundColor), radius:s.borderRadius, border:s.border, imgCount:imgs.length, imgW:ir&&Math.round(ir.width), imgH:ir&&Math.round(ir.height), imgRatio:ir&&ir.height?(ir.width/ir.height).toFixed(3):null, imgBoxRatio:ib&&ib.height?(ib.width/ib.height).toFixed(3):null, imgBg:imgBox?hex(getComputedStyle(imgBox).backgroundColor):null, imgClasses:imgs.map(i=>i.className.toString().slice(0,60)).slice(0,4), text:txt(c).slice(0,250), buttons:[...c.querySelectorAll('button,a[class*=btn],[class*=quick]')].map(b=>txt(b)||b.getAttribute('aria-label')||b.className.toString().slice(0,40)).slice(0,6), swatches:c.querySelectorAll('[class*=swatch],[class*=Swatch],[class*=shade],[class*=color]').length, badges:[...c.querySelectorAll('[class*=badge],[class*=Badge],[class*=tag],[class*=label],[class*=flag]')].map(txt).filter(Boolean).slice(0,4), html:c.outerHTML.length, titleTypo:(()=>{const t=[...c.querySelectorAll('h2,h3,h4,[class*=title],[class*=name]')].find(vis);return t?typo(t):null})(), priceTypo:(()=>{const t=[...c.querySelectorAll('[class*=price]')].find(vis);return t?typo(t):null})()}; });
  // grid
  if(cards[0]){ const g=cards[0].parentElement; const gs=getComputedStyle(g); out.productGrid={display:gs.display, cols:gs.gridTemplateColumns, gap:gs.gap, rowGap:gs.rowGap, columnGap:gs.columnGap, cls:g.className.toString().slice(0,80)}; }
  // accordions
  out.accordions=[...document.querySelectorAll('details summary, [aria-expanded], [class*=accordion] button, [class*=Accordion] button')].filter(vis).map(txt).filter(t=>t&&t.length<60).filter((v,i,a)=>a.indexOf(v)===i).slice(0,25);
  // trust
  const body=txt(document.body);
  out.trustPhrases=['free shipping','free standard shipping','vegan','cruelty','clean','klarna','afterpay','returns','dermatologist','paraben','sephora','pay in 4','4 interest-free','rewards','points','reviews'].filter(w=>body.toLowerCase().includes(w));
  out.recoHeadings=[...document.querySelectorAll('h2,h3,[class*=heading]')].filter(vis).map(txt).filter(t=>/you may|also|pair|complete|recommend|goes with|frequently|recently|similar|love|together|bestseller|routine|look/i.test(t)).slice(0,8);
  return out;
}
