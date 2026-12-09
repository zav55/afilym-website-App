const { chromium } = require('playwright');
const fs = require('fs');
const [,, url, name, mode] = process.argv; // mode: both|desk
const OUT='/home/user/efilym-research/v2/beauty/shots/';
const UA=process.env.UA||'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UAM='Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
async function run(browser, vp, ua, suffix, collect){
  const ctx = await browser.newContext({viewport:vp, userAgent:ua, deviceScaleFactor:1, locale:'en-US'});
  const page = await ctx.newPage();
  let status=0;
  try { const r = await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000}); status=r&&r.status(); } catch(e){ console.log('goto err',e.message); }
  try { await page.waitForLoadState('networkidle',{timeout:20000}); } catch(e){}
  const SELS=['#onetrust-accept-btn-handler','button:has-text("Accept All Cookies")','button:has-text("Autoriser tous les cookies")','button:has-text("Accept All")','button:has-text("Accept all")','button:has-text("ENTER SITE")','button:has-text("Enter site")','button:has-text("No thanks")','button:has-text("Accept")','button:has-text("I Accept")','button:has-text("Agree")','[aria-label="Close"]','[aria-label="close"]','button[aria-label*="lose"]','button:has-text("Close")'];
  async function dismiss(){ for (const sel of SELS) { try { const bs = page.locator(sel); const n=Math.min(await bs.count(),3); for(let i=0;i<n;i++){ const b=bs.nth(i); if (await b.isVisible({timeout:300})) { await b.click({timeout:1500}); await page.waitForTimeout(600);} } } catch(e){} } await page.keyboard.press('Escape').catch(()=>{}); await page.mouse.move(vp.width-5, vp.height-5).catch(()=>{}); }
  await page.waitForTimeout(2500); await dismiss();
  const h = await page.evaluate(()=>document.body.scrollHeight).catch(()=>3000);
  for (let y=0; y<Math.min(h,12000); y+=600){ await page.evaluate(y=>window.scrollTo(0,y),y).catch(()=>{}); await page.waitForTimeout(250); }
  await dismiss(); await page.evaluate(()=>window.scrollTo(0,0)).catch(()=>{}); await page.waitForTimeout(1500); await dismiss();
  const H = Math.min(await page.evaluate(()=>document.body.scrollHeight).catch(()=>3000), 6000);
  await page.screenshot({path:OUT+name+suffix+'.jpg', type:'jpeg', quality:70, clip:{x:0,y:0,width:vp.width,height:H}, fullPage:true}).catch(async e=>{console.log('ss err',e.message); await page.screenshot({path:OUT+name+suffix+'.jpg',type:'jpeg',quality:70});});
  console.log(suffix,'status',status,'title',await page.title().catch(()=>''), 'H',H);
  if (collect){
    const imgs = await page.evaluate(()=>{
      const out=[];
      document.querySelectorAll('img').forEach(i=>{ const s=i.currentSrc||i.src; if(s) out.push({src:s, srcset:(i.srcset||'').slice(0,600), w:i.naturalWidth, h:i.naturalHeight, alt:i.alt}); });
      document.querySelectorAll('source').forEach(s=>{ if(s.srcset) out.push({src:'', srcset:s.srcset.slice(0,600), w:0,h:0,alt:'<source>'}); });
      document.querySelectorAll('*').forEach(e=>{ const b=getComputedStyle(e).backgroundImage; if(b&&b.startsWith('url(')) out.push({src:b.slice(5,-2),w:0,h:0,alt:'<bg>'}); });
      const links=[...document.querySelectorAll('a[href]')].map(a=>a.href);
      return {imgs:out, links:[...new Set(links)]};
    });
    fs.writeFileSync(name+'.json', JSON.stringify({url,status,...imgs},null,1));
  }
  await ctx.close();
}
(async()=>{
  const browser = await chromium.launch();
  await run(browser,{width:1440,height:900},UA,'-desktop',true);
  if (mode!=='desk') await run(browser,{width:390,height:844},UAM,'-mobile',false);
  await browser.close();
})();
