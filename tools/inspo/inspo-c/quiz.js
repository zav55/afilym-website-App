const {chromium}=require('playwright');const fs=require('fs');const O='/home/user/efilym-research/inspo/ordinary/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://theordinary.com/en-us/regimen-builder.html',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(7000);await p.keyboard.press('Escape');
const log=[];
for(let step=0;step<14;step++){
 const info=await p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<900&&r.bottom>0};
  const m=document.querySelector('#maincontent')||document.body;
  return {text:m.innerText.trim().replace(/\n+/g,' / ').slice(0,1500),clickables:[...m.querySelectorAll('button, a, label, [role=button], [role=radio], [role=checkbox], input')].filter(vis).map(e=>({tag:e.tagName,cls:(e.className+'').slice(0,60),t:(e.innerText||e.value||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,60)})).slice(0,40)}});
 log.push({step,url:p.url(),...info});
 await p.screenshot({path:O+`regimen-step${step}.jpg`,type:'jpeg',quality:70});
 // choose: prefer option-like element, then next/continue/start
 const clicked=await p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.top<900&&r.bottom>0&&!e.disabled};
  const m=document.querySelector('#maincontent')||document.body;const els=[...m.querySelectorAll('button, label, [role=radio], [role=checkbox], [role=button], a')].filter(vis);
  const txt=e=>(e.innerText||'').trim().toLowerCase();
  const start=els.find(e=>/^(start|get started|begin|build my regimen|let.s go|start quiz|build)/.test(txt(e)));
  const opt=els.find(e=>/option|answer|choice|tile|radio|checkbox|card/i.test(e.className+' '+(e.getAttribute('role')||''))&&!e.classList.contains('selected')&&txt(e));
  const next=els.find(e=>/^(next|continue|see (my )?results|show results|skip|done|view results|get results)/.test(txt(e)));
  const r=[];if(start){start.click();r.push('start:'+txt(start))}else{ if(opt){opt.click();r.push('opt:'+txt(opt).slice(0,40))}}
  return {r,hasNext:!!next}});
 await p.waitForTimeout(1500);
 const nx=await p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!e.disabled};const els=[...document.querySelectorAll('#maincontent button, #maincontent a')].filter(vis);const n=els.find(e=>/^(next|continue|see (my )?results|show results|view results|get results|see my regimen)/i.test((e.innerText||'').trim()));if(n){n.click();return n.innerText.trim()}return null});
 log[log.length-1].action={...clicked,next:nx};
 await p.waitForTimeout(2500);
}
fs.writeFileSync(O+'regimen-flow.json',JSON.stringify(log,null,1));
await p.screenshot({path:O+'regimen-result-full.jpg',type:'jpeg',quality:70,fullPage:true});
console.log(log.map(l=>l.step+' '+JSON.stringify(l.action)+' :: '+l.text.slice(0,250)).join('\n'));await b.close();})();
