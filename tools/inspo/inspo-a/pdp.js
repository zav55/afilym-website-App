module.exports = function pdp(){
  const vis = el => { const r=el.getBoundingClientRect(); const s=getComputedStyle(el); return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'; };
  const hex = c => { const m=c&&c.match(/rgba?\(([^)]+)\)/); if(!m) return c; const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); if(p.length>3&&p[3]===0) return 'transparent'; return '#'+p.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')+(p.length>3&&p[3]<1?' a'+p[3]:''); };
  const txt = el => (el.innerText||'').trim().replace(/\s+/g,' ');
  const box = el => { if(!el) return null; const r=el.getBoundingClientRect(); return {x:Math.round(r.left),y:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height)}; };
  const st = el => { if(!el) return null; const s=getComputedStyle(el); return {font:s.fontFamily.split(',')[0]+' '+s.fontSize+' '+s.fontWeight, lh:s.lineHeight, ls:s.letterSpacing, tt:s.textTransform, color:hex(s.color), bg:hex(s.backgroundColor), radius:s.borderRadius, padding:s.padding, border:s.border}; };
  const o={};
  const h1=[...document.querySelectorAll('h1')].find(vis); o.title={text:h1&&txt(h1), box:box(h1), style:st(h1)};
  const price=[...document.querySelectorAll('[class*=price],[class*=Price]')].filter(vis).find(e=>/\$|£|€|\d/.test(txt(e))&&txt(e).length<40&&e.getBoundingClientRect().top<1200); o.price={text:price&&txt(price), box:box(price), style:st(price)};
  // gallery
  const imgs=[...document.querySelectorAll('main img, img')].filter(vis).filter(i=>{const r=i.getBoundingClientRect();return r.top+scrollY<1200&&r.width>40;});
  o.galleryImgs=imgs.slice(0,20).map(i=>({...box(i),alt:(i.alt||'').slice(0,40),cls:i.className.toString().slice(0,50)}));
  const big=imgs.filter(i=>i.getBoundingClientRect().width>300); const thumbs=imgs.filter(i=>{const w=i.getBoundingClientRect().width;return w<=140&&w>=40});
  o.galleryBigCount=big.length; o.thumbCount=thumbs.length; o.thumbSizes=thumbs.slice(0,3).map(box);
  const gal=big[0]&&big[0].closest('[class*=gallery],[class*=Gallery],[class*=media],[class*=Media],[class*=slider],[class*=carousel],.swiper');
  o.galleryContainer=gal?{cls:gal.className.toString().slice(0,100),box:box(gal),display:getComputedStyle(gal).display,grid:getComputedStyle(gal).gridTemplateColumns}:null;
  o.galleryCarousel=!!document.querySelector('main .swiper, main .splide, main .slick-slider, main .flickity-enabled, [class*=gallery] [class*=slide], [class*=Gallery] [class*=slide]');
  o.galleryVideo=[...document.querySelectorAll('main video')].length;
  // variant pickers
  const sw=[...document.querySelectorAll('[class*=swatch],[class*=Swatch],[class*=shade],[class*=Shade],[class*=variant] input,[class*=option] label,fieldset label,[role=radio]')].filter(vis).filter(e=>e.getBoundingClientRect().top+scrollY<2000);
  o.swatchCount=sw.length; o.swatchExamples=sw.slice(0,4).map(e=>({tag:e.tagName,cls:e.className.toString().slice(0,60),box:box(e),style:st(e),text:txt(e).slice(0,30),aria:e.getAttribute('aria-label')}));
  o.selects=[...document.querySelectorAll('select')].filter(vis).map(s=>({name:s.name,opts:s.options.length}));
  o.optionLabels=[...document.querySelectorAll('legend, [class*=option] [class*=label], [class*=variant] [class*=label], [class*=shade-name], [class*=selected]')].filter(vis).map(txt).filter(t=>t&&t.length<60).slice(0,8);
  o.sizeButtons=[...document.querySelectorAll('button, label')].filter(vis).filter(e=>/(\d+(\.\d+)?\s?(ml|oz|g|fl))|mini|full size|travel/i.test(txt(e))&&txt(e).length<40).slice(0,6).map(e=>({text:txt(e),style:st(e),box:box(e)}));
  // ATC
  const atc=[...document.querySelectorAll('button, input[type=submit], a')].filter(vis).filter(b=>/add to (bag|cart)|add to basket|^add\b/i.test(txt(b)||b.value||'')).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
  o.atc=atc.slice(0,3).map(b=>({text:txt(b)||b.value,box:box(b),style:st(b)}));
  const qty=[...document.querySelectorAll('[class*=quantity],[class*=Quantity],input[name=quantity]')].find(vis); o.qty=qty?{box:box(qty),style:st(qty),cls:qty.className.toString().slice(0,60)}:null;
  o.buyBoxText=(()=>{ const b=atc[0]; if(!b) return null; let p=b; for(let i=0;i<6&&p.parentElement;i++){ p=p.parentElement; if(p.getBoundingClientRect().height>500) break;} return txt(p).slice(0,900); })();
  o.paymentMsg=[...document.querySelectorAll('[class*=klarna],[class*=afterpay],klarna-placement,afterpay-placement,[class*=installment],shopify-payment-terms')].filter(vis).map(txt).slice(0,3);
  o.reviewsSummary=[...document.querySelectorAll('[class*=rating],[class*=Rating],[class*=star],[class*=review],[class*=Review]')].filter(vis).filter(e=>e.getBoundingClientRect().top+scrollY<1200).map(txt).filter(t=>t&&t.length<60).slice(0,4);
  o.headings=[...document.querySelectorAll('h2,h3')].filter(vis).map(e=>({t:txt(e).slice(0,60),y:Math.round(e.getBoundingClientRect().top+scrollY)})).slice(0,40);
  return o;
}
