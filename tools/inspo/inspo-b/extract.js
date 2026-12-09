// in-page extraction function (serialized)
module.exports = function extract(){
  const vw=innerWidth;
  const vis=el=>{const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&parseFloat(cs.opacity)>0;};
  const rgb2hex=c=>{const m=c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);if(!m)return c;const a=m[4]!==undefined?parseFloat(m[4]):1;const h='#'+[m[1],m[2],m[3]].map(x=>(+x|0).toString(16).padStart(2,'0')).join('');return a<1?h+' a'+a:h;};
  const typo=el=>{if(!el)return null;const c=getComputedStyle(el);return {text:(el.innerText||'').trim().slice(0,80),fontFamily:c.fontFamily,fontSize:c.fontSize,fontWeight:c.fontWeight,lineHeight:c.lineHeight,letterSpacing:c.letterSpacing,textTransform:c.textTransform,color:rgb2hex(c.color),fontStyle:c.fontStyle};};
  const firstVis=sel=>[...document.querySelectorAll(sel)].filter(e=>vis(e)&&(e.innerText||'').trim()).slice(0,3);
  const out={url:location.href,title:document.title,docHeight:document.documentElement.scrollHeight};
  out.typography={};
  for(const [k,s] of Object.entries({h1:'h1',h2:'h2',h3:'h3',h4:'h4',body:'body',p:'main p, p',nav:'header nav a, header a, nav a',button:'button, a[class*="button" i], a[class*="btn" i]',price:'[class*="price" i]',input:'input[type="email"], input[type="text"], input[type="search"]'})){
    out.typography[k]=(k==='body'?[document.body]:firstVis(s)).map(typo);
  }
  // font family frequency over text elements
  const ff={},fsz={},bg={},fg={},bgArea={};
  const all=[...document.querySelectorAll('body *')];
  for(const el of all){
    if(!vis(el))continue;
    const c=getComputedStyle(el);
    const hasText=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    if(hasText){ff[c.fontFamily]=(ff[c.fontFamily]||0)+1;const k=c.fontSize+'/'+c.fontWeight;fsz[k]=(fsz[k]||0)+1;const col=rgb2hex(c.color);fg[col]=(fg[col]||0)+1;}
    const b=c.backgroundColor;if(b&&b!=='rgba(0, 0, 0, 0)'&&b!=='transparent'){const h=rgb2hex(b);bg[h]=(bg[h]||0)+1;const r=el.getBoundingClientRect();bgArea[h]=(bgArea[h]||0)+Math.round(r.width*r.height/1000);}
  }
  const top=(o,n=12)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);
  out.fontFamilies=top(ff,10);out.fontSizeWeight=top(fsz,20);out.bgColors=top(bg);out.bgColorsByArea=top(bgArea);out.textColors=top(fg);
  out.htmlBg=rgb2hex(getComputedStyle(document.documentElement).backgroundColor);out.bodyBg=rgb2hex(getComputedStyle(document.body).backgroundColor);
  // CSS custom properties on :root
  const rootVars={};try{for(const sh of document.styleSheets){let rules;try{rules=sh.cssRules}catch(e){continue}for(const r of rules){if(r.selectorText&&/^(:root|html|body)$/.test(r.selectorText.trim())){for(const p of r.style){if(p.startsWith('--'))rootVars[p]=r.style.getPropertyValue(p).trim();}}}}}catch(e){}
  out.rootVarsSample=Object.fromEntries(Object.entries(rootVars).filter(([k,v])=>/color|font|radius|space|gap|width|ease|duration/i.test(k)).slice(0,120));
  // buttons
  const btns=[...document.querySelectorAll('button, a[role="button"], a[class*="button" i], a[class*="btn" i], input[type="submit"]')].filter(e=>vis(e)&&(e.innerText||e.value||'').trim()).slice(0,40);
  out.buttons=btns.map(b=>{const c=getComputedStyle(b);const r=b.getBoundingClientRect();return {text:(b.innerText||b.value).trim().slice(0,40),h:Math.round(r.height),w:Math.round(r.width),padding:c.padding,radius:c.borderRadius,bg:rgb2hex(c.backgroundColor),color:rgb2hex(c.color),border:c.border,font:c.fontFamily.split(',')[0]+' '+c.fontSize+' '+c.fontWeight+' '+c.textTransform+' ls:'+c.letterSpacing};});
  out.inputs=[...document.querySelectorAll('input:not([type=hidden]):not([type=radio]):not([type=checkbox]), select, textarea')].filter(vis).slice(0,8).map(i=>{const c=getComputedStyle(i);const r=i.getBoundingClientRect();return {type:i.type,ph:i.placeholder,h:Math.round(r.height),radius:c.borderRadius,border:c.border,bg:rgb2hex(c.backgroundColor),font:c.fontFamily.split(',')[0]+' '+c.fontSize};});
  // max-width
  const mw={};for(const el of all){const c=getComputedStyle(el);if(c.maxWidth!=='none'&&c.maxWidth!=='100%'&&vis(el)){const r=el.getBoundingClientRect();if(r.width>500){mw[c.maxWidth]=(mw[c.maxWidth]||0)+1;}}}
  out.maxWidths=top(mw,10);
  const wide={};for(const el of all){if(!vis(el))continue;const r=el.getBoundingClientRect();if(r.width>600&&r.width<vw-1){const k=Math.round(r.width)+' (left '+Math.round(r.left)+')';wide[k]=(wide[k]||0)+1;}}
  out.commonContentWidths=top(wide,8);
  // header
  const header=document.querySelector('header')||[...all].find(e=>{const c=getComputedStyle(e);return (c.position==='fixed'||c.position==='sticky')&&e.getBoundingClientRect().top<=0&&e.getBoundingClientRect().width>=vw-20;});
  if(header){const c=getComputedStyle(header);const r=header.getBoundingClientRect();
    const stickies=[];let e=header;while(e&&e!==document.body){const cs=getComputedStyle(e);if(cs.position!=='static')stickies.push(e.tagName+'.'+(e.className+'').slice(0,40)+':'+cs.position+' top='+cs.top+' z='+cs.zIndex);e=e.parentElement;}
    out.header={tag:header.tagName,cls:(header.className+'').slice(0,100),h:Math.round(r.height),top:Math.round(r.top),position:c.position,bg:rgb2hex(c.backgroundColor),positionChain:stickies,children:[...header.children].map(ch=>{const rr=ch.getBoundingClientRect();const cs=getComputedStyle(ch);return {tag:ch.tagName,cls:(ch.className+'').slice(0,60),h:Math.round(rr.height),top:Math.round(rr.top),bg:rgb2hex(cs.backgroundColor),pos:cs.position,text:(ch.innerText||'').trim().slice(0,120)}})};}
  out.fixedOrSticky=all.filter(e=>{const c=getComputedStyle(e);return (c.position==='fixed'||c.position==='sticky')&&vis(e);}).slice(0,25).map(e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);return {tag:e.tagName,cls:(e.className+'').slice(0,60),pos:c.position,top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),bg:rgb2hex(c.backgroundColor),text:(e.innerText||'').trim().slice(0,60)}});
  // top-of-page text (announcement)
  out.topStrip=[...new Set([15,30,45].flatMap(y=>[200,720,1200].map(x=>{const el=document.elementFromPoint(x,y);return el?(el.innerText||'').trim().slice(0,150):''})))].filter(Boolean);
  // sections
  const main=document.querySelector('main')||document.body;
  let container=main;while(container.children.length===1)container=container.children[0];
  out.sections=[...container.children].filter(vis).map(s=>{const r=s.getBoundingClientRect();const c=getComputedStyle(s);const hs=[...s.querySelectorAll('h1,h2,h3,h4')].filter(vis).slice(0,3).map(h=>h.innerText.trim().slice(0,60));return {tag:s.tagName,cls:(s.className+'').slice(0,80),id:s.id,top:Math.round(r.top+scrollY),h:Math.round(r.height),padT:c.paddingTop,padB:c.paddingBottom,marT:c.marginTop,marB:c.marginBottom,bg:rgb2hex(c.backgroundColor),headings:hs,imgs:s.querySelectorAll('img').length,videos:s.querySelectorAll('video').length,links:s.querySelectorAll('a').length,text:(s.innerText||'').trim().replace(/\s+/g,' ').slice(0,200)};});
  // gaps between sections
  out.sectionGaps=out.sections.slice(1).map((s,i)=>s.top-(out.sections[i].top+out.sections[i].h));
  // footer
  const footer=document.querySelector('footer');
  if(footer){const c=getComputedStyle(footer);out.footer={bg:rgb2hex(c.backgroundColor),color:rgb2hex(c.color),h:Math.round(footer.getBoundingClientRect().height),text:footer.innerText.trim().replace(/\n{2,}/g,'\n').slice(0,3000),groups:[...footer.querySelectorAll('ul')].map(u=>{let h=u.previousElementSibling;let ht=h?(h.innerText||'').trim():'';if(!ht&&u.parentElement){const p=u.parentElement.querySelector('h2,h3,h4,h5,p,button,span');ht=p&&!u.contains(p)?p.innerText.trim():''}return {heading:ht.slice(0,40),links:[...u.querySelectorAll('a')].map(a=>a.innerText.trim()).filter(Boolean)}}).filter(g=>g.links.length)};}
  // tech
  const scripts=[...document.scripts].map(s=>s.src).filter(Boolean);
  const html=document.documentElement.outerHTML;
  out.tech={
    gsap:!!window.gsap||/gsap/i.test(scripts.join(' ')),scrollTrigger:!!window.ScrollTrigger,lenis:!!window.Lenis||document.documentElement.classList.contains('lenis')||/lenis/i.test(scripts.join(' ')),
    swiper:!!window.Swiper||!!document.querySelector('.swiper,.swiper-container,swiper-container'),splide:!!window.Splide||!!document.querySelector('.splide'),
    flickity:!!document.querySelector('.flickity-enabled'),slick:!!document.querySelector('.slick-slider'),emblaLike:!!document.querySelector('[class*="embla" i]'),keenSlider:!!document.querySelector('.keen-slider'),
    framer:/framer-motion|data-framer/i.test(html),lottie:!!window.lottie||!!window.bodymovin||!!document.querySelector('lottie-player,dotlottie-player,[class*="lottie" i]'),three:!!window.THREE||/three(\.min)?\.js/i.test(scripts.join(' ')),
    shopify:!!window.Shopify,shopifyTheme:window.Shopify&&window.Shopify.theme?JSON.stringify(window.Shopify.theme).slice(0,200):null,hydrogen:/hydrogen/i.test(html.slice(0,200000)),next:!!window.__NEXT_DATA__||!!document.querySelector('#__next')||/\/_next\//.test(scripts.join(' ')),nextAppRouter:!!window.__next_f,nuxt:!!window.__NUXT__,react:!!document.querySelector('[data-reactroot]')||!!window.React||Object.keys(document.body).some(k=>k.startsWith('__react'))||!!document.querySelector('#__next')||!!window.__next_f,vue:!!window.Vue||!!document.querySelector('[data-v-app]'),aos:!!document.querySelector('[data-aos]'),
    tailwindish:document.querySelectorAll('[class*="flex "],[class*=" px-"],[class*="md:"]').length,
    scriptHosts:[...new Set(scripts.map(s=>{try{return new URL(s).host}catch(e){return ''}}))],
    generator:(document.querySelector('meta[name=generator]')||{}).content||null,
  };
  out.videos=[...document.querySelectorAll('video')].map(v=>({autoplay:v.autoplay,muted:v.muted,loop:v.loop,playsInline:v.playsInline,paused:v.paused,src:(v.currentSrc||v.src||'').slice(0,150),w:Math.round(v.getBoundingClientRect().width),h:Math.round(v.getBoundingClientRect().height),poster:!!v.poster}));
  out.marquee=all.filter(e=>/marquee|ticker|scrolling-text|infinite/i.test(e.className+'')).slice(0,5).map(e=>({cls:(e.className+'').slice(0,80),text:(e.innerText||'').trim().slice(0,100)}));
  try{out.runningAnimations=document.getAnimations().slice(0,40).map(a=>({name:a.animationName||a.constructor.name,target:a.effect&&a.effect.target?(a.effect.target.tagName+'.'+(a.effect.target.className+'').slice(0,50)):'',dur:a.effect&&a.effect.getTiming?a.effect.getTiming().duration:null,iter:a.effect&&a.effect.getTiming?a.effect.getTiming().iterations:null}));}catch(e){}
  out.revealCandidates=all.filter(e=>/reveal|fade-?in|animate|in-?view|aos|scroll-?anim|appear/i.test((e.className+'')+' '+Object.keys(e.dataset||{}).join(' '))).slice(0,10).map(e=>e.tagName+'.'+(e.className+'').slice(0,80));
  out.transitions=top(all.filter(vis).reduce((o,e)=>{const c=getComputedStyle(e);if(c.transitionDuration!=='0s'){const k=c.transitionProperty.slice(0,40)+' '+c.transitionDuration+' '+c.transitionTimingFunction;o[k]=(o[k]||0)+1;}return o;},{}),10);
  out.quickAdd=[...document.querySelectorAll('button,a')].filter(b=>/quick|add to (bag|cart)|^\+$/i.test((b.innerText||b.getAttribute('aria-label')||'').trim())).slice(0,8).map(b=>({text:(b.innerText||b.getAttribute('aria-label')||'').trim().slice(0,40),visible:vis(b)}));
  // product cards
  const plinks=[...document.querySelectorAll('a[href*="/products/"]')].filter(a=>a.querySelector('img'));
  const cards=[];const seen=new Set();
  for(const a of plinks){let card=a;for(let i=0;i<6&&card.parentElement;i++){if(/\$|Rs|PKR|€|£/.test(card.innerText||'')&&card.getBoundingClientRect().height>150)break;card=card.parentElement;}
    if(seen.has(card))continue;seen.add(card);
    const imgs=[...card.querySelectorAll('img')];const im=imgs.find(vis)||imgs[0];const ir=im?im.getBoundingClientRect():null;const cr=card.getBoundingClientRect();const cc=getComputedStyle(card);
    cards.push({w:Math.round(cr.width),h:Math.round(cr.height),imgW:ir?Math.round(ir.width):0,imgH:ir?Math.round(ir.height):0,ratio:ir&&ir.height?(ir.width/ir.height).toFixed(3):null,natural:im?im.naturalWidth+'x'+im.naturalHeight:null,imgCount:imgs.length,imgRadius:im?getComputedStyle(im).borderRadius:null,cardRadius:cc.borderRadius,cardBg:rgb2hex(cc.backgroundColor),text:(card.innerText||'').trim().replace(/\n+/g,' | ').slice(0,200),swatchLike:card.querySelectorAll('[class*="swatch" i],[class*="color" i] button,[class*="colour" i]').length,cls:(card.className+'').slice(0,80)});
    if(cards.length>=8)break;}
  out.productCards=cards;
  // card typography
  if(cards.length){const a=plinks[0];let card=a;for(let i=0;i<6&&card.parentElement;i++){if(/\$/.test(card.innerText||'')&&card.getBoundingClientRect().height>150)break;card=card.parentElement;}
    out.cardTextStyles=[...card.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).slice(0,8).map(typo);
    // grid
    let g=card.parentElement;for(let i=0;i<4&&g;i++){const c=getComputedStyle(g);if(c.display.includes('grid')||(c.display.includes('flex')&&g.children.length>2)){out.productGrid={display:c.display,cols:c.gridTemplateColumns,gap:c.gap,colGap:c.columnGap,rowGap:c.rowGap,children:g.children.length,w:Math.round(g.getBoundingClientRect().width),padding:c.padding};break;}g=g.parentElement;}
  }
  // radius frequencies
  const rad={};for(const el of all){if(!vis(el))continue;const r=getComputedStyle(el).borderRadius;if(r!=='0px'){const k=el.tagName+':'+r;rad[k]=(rad[k]||0)+1;}}
  out.radii=top(rad,15);
  // accordions & details
  out.accordions=[...document.querySelectorAll('details>summary, [aria-expanded]')].filter(vis).slice(0,30).map(e=>(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,60));
  out.h1all=[...document.querySelectorAll('h1,h2')].filter(vis).slice(0,40).map(h=>h.tagName+': '+h.innerText.trim().replace(/\s+/g,' ').slice(0,80));
  out.imageAlts=[...document.querySelectorAll('main img, img')].slice(0,0);
  return out;
}
