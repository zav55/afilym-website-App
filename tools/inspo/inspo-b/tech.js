const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto(process.argv[2],{waitUntil:'domcontentloaded'});await p.waitForTimeout(6000);
console.log(await p.evaluate(()=>({scripts:[...document.scripts].map(s=>s.src).filter(s=>s.includes(location.host)).slice(0,15),winKeys:Object.keys(window).filter(k=>/^(__|[A-Z_]{4,}|next|nuxt|astro|remix|vite|React|swiper|Swiper)/i.test(k)).slice(0,40),astro:!!document.querySelector('astro-island'),reactRoot:!!document.querySelector('[id=root],[id=app]'),rootKeys:Object.keys(document.querySelector('body>div')||{}).filter(k=>k.startsWith('__react')),bodyKids:[...document.body.children].slice(0,8).map(e=>e.tagName+'#'+e.id+'.'+(e.className+'').slice(0,30)),meta:[...document.querySelectorAll('meta')].map(m=>(m.name||m.getAttribute('property')||'')+'='+(m.content||'').slice(0,40)).filter(s=>/generator|framework|version/i.test(s))})));
await b.close()})();
