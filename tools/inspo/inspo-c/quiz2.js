const {chromium}=require('playwright');const fs=require('fs');const O='/home/user/efilym-research/inspo/ordinary/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://theordinary.com/en-us/regimen-builder.html',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(7000);await p.keyboard.press('Escape');
await p.click('.js-cookie_consent-btn').catch(()=>{});await p.waitForTimeout(800);await p.screenshot({path:O+'regimen-step0.jpg',type:'jpeg',quality:70});
await p.click('button.regimen-builder__ok');await p.waitForTimeout(2500);
const log=[];
for(let step=1;step<16;step++){
 const info=await p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&r.top<900&&r.bottom>0&&s.visibility!='hidden'&&s.opacity!='0'};
  const leaves=[...document.querySelectorAll('#maincontent *')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())).map(e=>{const s=getComputedStyle(e);return e.tagName+'.'+(e.className+'').split(' ')[0]+' ['+s.fontSize+'/'+s.fontWeight+'] '+e.innerText.trim().replace(/\s+/g,' ').slice(0,80)});
  const cl=[...document.querySelectorAll('#maincontent button, #maincontent label, #maincontent input, #maincontent select, #maincontent [role=radio], #maincontent [role=checkbox]')].filter(vis).map(e=>{const s=getComputedStyle(e);return {tag:e.tagName,type:e.type,cls:(e.className+'').slice(0,70),t:(e.innerText||e.value||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,50),dis:e.disabled,bg:s.backgroundColor,radius:s.borderRadius,border:s.borderTop,h:Math.round(e.getBoundingClientRect().height),w:Math.round(e.getBoundingClientRect().width)}});
  return {leaves:leaves.slice(0,60),cl:cl.slice(0,40)}});
 log.push({step,url:p.url(),...info});
 await p.screenshot({path:O+`regimen-step${step}.jpg`,type:'jpeg',quality:70});
 // act with real input
 const act=[];
 const inputs=p.locator('#maincontent input[type=text]:visible, #maincontent input[type=number]:visible, #maincontent input[type=tel]:visible, #maincontent input[type=email]:visible');
 for(let i=0;i<await inputs.count();i++){const el=inputs.nth(i);const ph=await el.getAttribute('placeholder')||'';if(/mail/i.test(ph)){act.push('skip-email');continue;}await el.click().catch(()=>{});await el.pressSequentially(step==1?'Sana':'28',{delay:40}).catch(()=>{});act.push('typed:'+ph)}
 const sels=p.locator('#maincontent select:visible');for(let i=0;i<await sels.count();i++){await sels.nth(i).selectOption({index:3}).catch(()=>{});act.push('select')}
 if(!act.filter(a=>a!='skip-email').length){
  const opts=p.locator('#maincontent label:visible, #maincontent [role=radio]:visible, #maincontent [role=checkbox]:visible, #maincontent button:visible').filter({hasNotText:/^(Next|Back|Close|Let's Begin|Why We Ask|Previous|Skip)$/});
  const n=await opts.count();const texts=[];for(let i=0;i<Math.min(n,30);i++)texts.push((await opts.nth(i).innerText().catch(()=>'')).trim().slice(0,40));
  const idx=texts.findIndex(t=>t.length>1&&!/why we ask|close|next|back/i.test(t));
  if(idx>=0){await opts.nth(idx).click({timeout:3000}).catch(e=>act.push('err'));act.push('opt:'+texts[idx]);}
  if(idx>=0&&texts.filter(t=>t).length>4){const i2=texts.findIndex((t,i)=>i>idx+1&&t.length>1&&!/why we ask|close|next|back/i.test(t));if(i2>0){await opts.nth(i2).click({timeout:3000}).catch(()=>{});act.push('opt2:'+texts[i2])}}
 }
 await p.waitForTimeout(1000);
 let nx=null;const nb=p.locator('#maincontent button:visible, #maincontent a:visible').filter({hasText:/^\s*(Next|Continue|See|Show|View|Get|Build|Submit|Done)/});
 if(await nb.count()){const t=await nb.first().innerText();await nb.first().click({timeout:4000}).then(()=>nx=t).catch(()=>nx='disabled:'+t)}
 log[log.length-1].act=act;log[log.length-1].next=nx;console.log(step,JSON.stringify(act),nx, info.leaves.slice(0,2).join(' || '));
 await p.waitForTimeout(3000);
}
fs.writeFileSync(O+'regimen-flow.json',JSON.stringify(log,null,1));
await p.screenshot({path:O+'regimen-result-full.jpg',type:'jpeg',quality:70,fullPage:true});await b.close();})();
