const {chromium}=require('playwright');
(async()=>{
 const url=process.argv[2];
 const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:1440,height:900}});
 let r;
 try{ r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000}); }catch(e){console.log('ERR',e.message)}
 console.log('status',r&&r.status(), p.url());
 await p.waitForTimeout(6000);
 console.log('title',await p.title());
 const links=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>(a.innerText||a.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,50)+' | '+a.href).filter((v,i,s)=>s.indexOf(v)===i));
 console.log(links.slice(0,250).join('\n'));
 await p.screenshot({path:'explore-'+(new URL(url)).hostname+'.jpg',type:'jpeg',quality:60});
 await b.close();
})();
