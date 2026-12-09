const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(6000);
await p.keyboard.press('Escape');
const r=await p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
const S=e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return {tag:e.tagName,cls:(e.className+'').slice(0,90),x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height),font:s.fontFamily.slice(0,40),size:s.fontSize,weight:s.fontWeight,ls:s.letterSpacing,tt:s.textTransform,color:s.color,bg:s.backgroundColor,radius:s.borderRadius,border:s.borderTop,pad:s.padding,text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,200)}};
// all text leaf elements in top 1600px
const leaves=[...document.querySelectorAll('#maincontent *')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())&&e.getBoundingClientRect().y+scrollY<2600).slice(0,160).map(S);
const imgs=[...document.querySelectorAll('#maincontent img')].filter(vis).slice(0,15).map(i=>({src:i.currentSrc.slice(0,120),...S(i),nat:i.naturalWidth+'x'+i.naturalHeight}));
const btns=[...document.querySelectorAll('#maincontent button, #maincontent .btn, #maincontent [role=tab], #maincontent summary')].filter(vis).slice(0,40).map(S);
const accordions=[...document.querySelectorAll('#maincontent [class*=accordion], #maincontent [class*=collapse], #maincontent details, #maincontent [aria-expanded]')].filter(vis).slice(0,30).map(S);
const headings=[...document.querySelectorAll('#maincontent h1,main h2,main h3,main h4')].filter(vis).map(e=>e.tagName+': '+e.innerText.trim().slice(0,80));
return {leaves,imgs,btns,accordions,headings,mainText:(document.querySelector('#maincontent')||document.body).innerText.slice(0,9000)}});
fs.writeFileSync('/home/user/efilym-research/inspo/ordinary/pdp-detail.json',JSON.stringify(r,null,1));
// sticky ATC test
await p.evaluate(()=>window.scrollTo(0,2500));await p.waitForTimeout(1500);
await p.screenshot({path:'/home/user/efilym-research/inspo/ordinary/product-scrolled.jpg',type:'jpeg',quality:70});
const sticky=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return (s.position=='fixed'||s.position=='sticky')&&r.height>30&&r.width>200&&r.top<900&&r.bottom>0}).map(e=>({cls:(e.className+'').slice(0,80),pos:getComputedStyle(e).position,top:Math.round(e.getBoundingClientRect().top),h:Math.round(e.getBoundingClientRect().height),text:e.innerText.trim().replace(/\s+/g,' ').slice(0,120)})));
console.log(JSON.stringify(sticky,null,1));
// hover on gallery / card
await b.close();})();
