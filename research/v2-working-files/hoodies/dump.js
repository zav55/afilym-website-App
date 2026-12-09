const { chromium } = require('playwright'); const fs=require('fs');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', viewport:{width:1440,height:900}});
  const p = await ctx.newPage();
  for (const [name,base] of [['fog','https://fearofgod.com'],['stu','https://eu.stussy.com']]) {
    let all=[];
    for (let pg=1; pg<=6; pg++){ await p.goto(`${base}/products.json?limit=250&page=${pg}`,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(1500);
      let j; try{ j=JSON.parse(await p.innerText('body')); }catch(e){console.log('parse fail',name,pg);break;}
      if(!j.products.length) break; all=all.concat(j.products); }
    fs.writeFileSync(`${name}.json`, JSON.stringify(all)); console.log(name, all.length);
  }
  await b.close();
})();
