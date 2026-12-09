const {chromium}=require('playwright'); const fs=require('fs');
const extract=require('./extract.js'), pdp=require('./pdp.js');
const site=process.argv[2]; const only=process.argv[3];
const CFG={fenty:{base:'https://fentybeauty.com',pages:{home:'/',category:'/collections/makeup-lip',product:'/products/gloss-bomb-universal-lip-luminizer-cherry-amor',about:'/pages/about-the-brands'}},
 rarebeauty:{base:'https://www.rarebeauty.com',pages:{home:'/',category:'/collections/cheek',product:'/products/soft-pinch-liquid-blush',about:'/pages/about'}}};
const OUT=`/home/user/efilym-research/inspo/${site}`; fs.mkdirSync(OUT,{recursive:true});
const dataFile=OUT+'/data.json'; const data=fs.existsSync(dataFile)?JSON.parse(fs.readFileSync(dataFile)):{site,pages:{}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function dismiss(p){ for(let i=0;i<3;i++){ await p.keyboard.press('Escape').catch(()=>{});
  const n=await p.evaluate(()=>{ let c=0; const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
    const cands=[...document.querySelectorAll('button,a,[role=button],div[class*=close],span[class*=close]')].filter(vis);
    for(const b of cands){ const t=((b.innerText||'')+' '+(b.getAttribute('aria-label')||'')+' '+(b.getAttribute('title')||'')).trim().toLowerCase(); const cls=(b.className||'').toString().toLowerCase();
      if(/^(×|x|✕)$/.test((b.innerText||'').trim())||/\b(close|dismiss|no,? thanks|no thank you|accept all|accept|reject all|decline|got it|i agree|continue shopping|stay on)\b/.test(t)||(/close/.test(cls)&&t.length<20)){ const inDialog=b.closest('[role=dialog],[aria-modal],[class*=modal],[class*=popup],[class*=Popup],[class*=klaviyo],[class*=cookie],[id*=cookie],[id*=onetrust],[class*=onetrust],[class*=banner],[id*=attentive],[class*=needsclick],[id*=ge],[class*=overlay]'); if(inDialog||/accept|cookie/.test(t)){ try{b.click();c++}catch(e){} } } }
    return c; }).catch(()=>0);
  await sleep(800); if(!n&&i>0) break; } }
async function autoScroll(p){ await p.evaluate(async()=>{ const h=()=>document.documentElement.scrollHeight; let y=0; while(y<h()&&y<40000){ y+=600; window.scrollTo(0,y); await new Promise(r=>setTimeout(r,250)); } window.scrollTo(0,0); await new Promise(r=>setTimeout(r,800)); }); }
(async()=>{
 const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1});
 await ctx.addInitScript(()=>{ window.__ioCount=0; const O=window.IntersectionObserver; if(O){ window.IntersectionObserver=function(cb,o){ window.__ioCount++; return new O(cb,o); }; window.IntersectionObserver.prototype=O.prototype; } });
 for(const [name,path] of Object.entries(CFG[site].pages)){ if(only&&only!==name) continue;
  const url=CFG[site].base+path; const rec={url}; console.log('==',name,url);
  const p=await ctx.newPage();
  try{ const r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000}); rec.status=r&&r.status(); }catch(e){ rec.error=e.message; console.log(e.message); }
  await p.waitForLoadState('load',{timeout:30000}).catch(()=>{}); await sleep(5000); await dismiss(p); await sleep(1500); await dismiss(p);
  rec.finalUrl=p.url(); rec.title=await p.title();
  const body=await p.evaluate(()=>document.body.innerText.slice(0,300)); if(/access denied|captcha|verify you are human|blocked/i.test(body)) rec.blocked=body;
  // header state at top
  const hdrTop=await p.evaluate(()=>{const h=document.querySelector('header')||document.querySelector('[class*=header]'); if(!h) return null; const s=getComputedStyle(h); const r=h.getBoundingClientRect(); return {top:r.top,h:r.height,bg:s.backgroundColor,pos:s.position,cls:h.className.toString().slice(0,120),color:getComputedStyle(h.querySelector('a')||h).color}});
  const clsBefore=await p.evaluate(()=>[...document.querySelectorAll('body *')].slice(0,6000).map(e=>e.className&&e.className.toString()));
  await p.screenshot({path:`${OUT}/${name}-desktop.jpg`,type:'jpeg',quality:70});
  // mega menu
  if(name==='home'){ rec.megaMenu=[];
    const items=await p.evaluate(()=>{const h=document.querySelector('header')||document.body; return [...h.querySelectorAll('nav a, nav button, [class*=menu] a, [class*=nav] a, [class*=nav] button')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.top<200&&r.top>=0&&(e.innerText||'').trim().length>1&&(e.innerText||'').trim().length<30}).map(e=>{const r=e.getBoundingClientRect();return {t:e.innerText.trim(),x:r.left+r.width/2,y:r.top+r.height/2}})});
    const uniq=[];for(const it of items){ if(!uniq.find(u=>u.t===it.t)) uniq.push(it);} rec.navPositions=uniq.slice(0,15);
    const visLinks=()=>p.evaluate(()=>[...document.querySelectorAll('a,h2,h3,h4,p,span')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&r.top<900&&r.top>0&&s.visibility!=='hidden'&&parseFloat(s.opacity)>0.3&&(e.innerText||'').trim()&&e.children.length===0}).map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return {t:e.innerText.trim().replace(/\s+/g,' ').slice(0,50),tag:e.tagName,x:Math.round(r.left),y:Math.round(r.top),fw:s.fontWeight,tt:s.textTransform,fs:s.fontSize}}));
    const base=new Set((await visLinks()).map(l=>l.t+l.x+l.y));
    for(const it of uniq.filter(u=>u.y>90).slice(0,9)){ await p.mouse.move(it.x,it.y); await sleep(1100);
      const now=(await visLinks()).filter(l=>!base.has(l.t+l.x+l.y));
      if(now.length>3){ const cols={}; for(const l of now){ const k=Math.round(l.x/40)*40; (cols[k]=cols[k]||[]).push((l.fw>=600||l.tt==='uppercase'?'**':'')+l.t); }
        const pan=await p.evaluate(()=>{ let best=null; for(const e of document.querySelectorAll('body *')){ const r=e.getBoundingClientRect(); const s=getComputedStyle(e); if(r.top>60&&r.top<220&&r.width>1000&&r.height>150&&r.height<800&&s.visibility!=='hidden'&&s.backgroundColor!=='rgba(0, 0, 0, 0)'&&parseFloat(s.opacity)>0.5){ if(!best||r.height>best.h) best={cls:e.className.toString().slice(0,60),top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),bg:s.backgroundColor,imgs:[...e.querySelectorAll('img')].filter(i=>i.getBoundingClientRect().width>50).length}; } } return best; });
        rec.megaMenu.push({item:it.t,panel:pan,columns:Object.entries(cols).sort((a,b)=>a[0]-b[0]).map(([x,v])=>({x:+x,items:v.slice(0,20)}))});
        if(rec.megaMenu.length===1) await p.screenshot({path:`${OUT}/home-megamenu.jpg`,type:'jpeg',quality:70}); }
      await p.mouse.move(720,880); await sleep(500); }
    await p.mouse.move(700,600); await sleep(800);
  }
  await autoScroll(p); await dismiss(p);
  // header after scroll
  await p.evaluate(()=>window.scrollTo(0,1500)); await sleep(1200);
  rec.headerScrolled=await p.evaluate(()=>{const h=document.querySelector('header')||document.querySelector('[class*=header]'); if(!h) return null; const s=getComputedStyle(h); const r=h.getBoundingClientRect(); return {top:r.top,h:r.height,bg:s.backgroundColor,pos:s.position,cls:h.className.toString().slice(0,120),color:getComputedStyle(h.querySelector('a')||h).color}});
  rec.headerTop=hdrTop;
  rec.fixedAfterScroll=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return (s.position==='fixed'||s.position==='sticky')&&e.getBoundingClientRect().height>20&&e.getBoundingClientRect().width>200&&e.getBoundingClientRect().top<900&&e.getBoundingClientRect().bottom>0}).map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,cls:e.className.toString().slice(0,80),pos:getComputedStyle(e).position,top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,120)}}).slice(0,10));
  const clsAfter=await p.evaluate(()=>[...document.querySelectorAll('body *')].slice(0,6000).map(e=>e.className&&e.className.toString()));
  const changed={}; for(let i=0;i<Math.min(clsBefore.length,clsAfter.length);i++){ if(clsBefore[i]!==clsAfter[i]&&typeof clsAfter[i]==='string'){ const a=new Set((clsBefore[i]||'').split(/\s+/)); const added=clsAfter[i].split(/\s+/).filter(c=>c&&!a.has(c)); for(const c of added) changed[c]=(changed[c]||0)+1; } }
  rec.classesAddedOnScroll=Object.entries(changed).sort((a,b)=>b[1]-a[1]).slice(0,20);
  if(name==='product'){ await p.evaluate(()=>window.scrollTo(0,0)); await sleep(800); rec.pdp=await p.evaluate(pdp); await p.evaluate(()=>window.scrollTo(0,2200)); await sleep(1200);
    rec.stickyATC=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return (s.position==='fixed'||s.position==='sticky')&&r.width>300&&r.height>30&&r.top<900&&r.bottom>0&&/add to|bag|cart/i.test(e.innerText||'')}).map(e=>{const r=e.getBoundingClientRect();return {cls:e.className.toString().slice(0,80),pos:getComputedStyle(e).position,top:Math.round(r.top),h:Math.round(r.height),bg:getComputedStyle(e).backgroundColor,text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,150)}}).slice(0,4));
    await p.screenshot({path:`${OUT}/product-scrolled-sticky.jpg`,type:'jpeg',quality:70}); }
  await p.evaluate(()=>window.scrollTo(0,0)); await sleep(800);
  rec.data=await p.evaluate(extract);
  // hover swap test on first product card
  const hov=await p.evaluate(()=>{ const a=[...document.querySelectorAll('a[href*="/products/"]')].find(a=>{const i=a.querySelector('img');if(!i)return false;const r=i.getBoundingClientRect();return r.width>150&&r.width<600}); if(!a) return null; a.scrollIntoView({block:'center'}); const c=a.closest('li,article,[class*=card],[class*=Card],[class*=tile]')||a; c.setAttribute('data-probe','1'); return true; });
  if(hov){ await sleep(1000); const snap=()=>p.evaluate(()=>{const c=document.querySelector('[data-probe]'); return [...c.querySelectorAll('img,video,button')].map(i=>{const s=getComputedStyle(i);const r=i.getBoundingClientRect();return [i.tagName,i.currentSrc&&i.currentSrc.slice(-50),s.opacity,s.transform,s.visibility,Math.round(r.width),(i.innerText||'').trim().slice(0,20)].join('|')})});
    const before=await snap(); const el=await p.$('[data-probe]'); const bx=await el.boundingBox(); await el.screenshot({path:`${OUT}/${name}-card-before.jpg`,type:'jpeg',quality:70}).catch(()=>{}); await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/3); await sleep(1200); const after=await snap(); await el.screenshot({path:`${OUT}/${name}-card-hover.jpg`,type:'jpeg',quality:70}).catch(()=>{});
    rec.cardHover={before,after,changed:JSON.stringify(before)!==JSON.stringify(after)}; await p.mouse.move(5,890); }
  await p.evaluate(()=>window.scrollTo(0,0)); await sleep(800);
  try{ await p.screenshot({path:`${OUT}/${name}-full.jpg`,type:'jpeg',quality:70,fullPage:true}); }catch(e){ rec.fullErr=e.message; }
  await p.close();
  // mobile
  if(name==='home'||name==='product'){ const mc=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}); const mp=await mc.newPage();
    try{ await mp.goto(url,{waitUntil:'domcontentloaded',timeout:90000}); await mp.waitForLoadState('load',{timeout:30000}).catch(()=>{}); await sleep(5000); await dismiss(mp); await sleep(1200); await dismiss(mp);
      await mp.screenshot({path:`${OUT}/${name}-mobile.jpg`,type:'jpeg',quality:70});
      rec.mobile=await mp.evaluate(()=>{const h=document.querySelector('header'); const h1=document.querySelector('h1'); return {header:h?{h:Math.round(h.getBoundingClientRect().height)}:null, h1:h1?getComputedStyle(h1).fontSize:null, fixed:[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return s.position==='fixed'&&r.height>30&&r.width>200&&r.top<844&&r.bottom>0}).map(e=>({cls:e.className.toString().slice(0,60),top:Math.round(e.getBoundingClientRect().top),h:Math.round(e.getBoundingClientRect().height),text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,80)})).slice(0,6)}}); }catch(e){ rec.mobileErr=e.message; }
    await mc.close(); }
  data.pages[name]=rec; fs.writeFileSync(dataFile,JSON.stringify(data,null,1)); console.log('saved',name,rec.status);
 }
 await b.close();
})();
