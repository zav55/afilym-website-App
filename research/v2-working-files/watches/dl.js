const { chromium } = require('playwright'); const fs=require('fs');
const rows = fs.readFileSync('cands2.tsv','utf8').split('\n').map(l=>l.split('\t'));
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext({userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  const idx=[]; let i=0;
  const sites=process.argv.slice(2);
  const todo=rows.filter(r=>sites.includes(r[0]));
  const workers=[0,1,2,3,4,5].map(async()=>{ const p=await ctx.newPage();
    while(todo.length){ const [site,page,u]=todo.shift(); const n=String(i++).padStart(3,'0');
      try{ const r=await p.goto(u,{timeout:30000}); const buf=await r.body(); if(r.status()===200 && buf.length>25000){ fs.mkdirSync('dl/'+site,{recursive:true}); const f=`dl/${site}/${n}.img`; fs.writeFileSync(f,buf); idx.push([f,site,page,u].join('\t')); } }catch(e){} } });
  await Promise.all(workers);
  fs.appendFileSync('dlindex.tsv', idx.join('\n')+'\n'); console.log('saved',idx.length); await b.close();
})();
