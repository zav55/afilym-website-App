const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const c=await b.newContext({userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',viewport:{width:1440,height:900}});
const p=await c.newPage();await p.goto('https://zerolifestyle.co/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(8000);
let all=[];for(let pg=1;pg<6;pg++){const j=await p.evaluate(async(pg)=>{const r=await fetch('/products.json?limit=250&page='+pg);return await r.text()},pg);const d=JSON.parse(j);if(!d.products.length)break;all=all.concat(d.products);}
fs.writeFileSync('products.json',JSON.stringify(all));
const cj=await p.evaluate(async()=>{const r=await fetch('/collections.json?limit=250');return await r.text()});fs.writeFileSync('collections.json',cj);
console.log(all.length);await b.close();})();
