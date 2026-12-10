const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const r={};
 for (const [f,w,mob] of JSON.parse(process.argv[2])) {
  const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('http://localhost:8771/'+f,{waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready);
  r[f]= mob? await p.evaluate(()=>Math.ceil(document.querySelector('body > div').getBoundingClientRect().height)) : await p.evaluate(()=>document.documentElement.scrollHeight);
  r[f+'_poz']=await p.evaluate((mob)=>{const ol=document.querySelector('[data-lpk-ol]'); if(!ol) return []; const o=ol.getBoundingClientRect(); return [...ol.querySelectorAll('[data-lpk-ik]')].map(i=>{const b=i.getBoundingClientRect(); const cs=getComputedStyle(ol); const v=cs.display.includes('flex')&&cs.flexDirection==='row'; return Math.round(!v? b.top+b.height/2-o.top : b.left+b.width/2-o.left)})}, !!mob);
  const sw=await p.evaluate(()=>document.documentElement.scrollWidth); if(sw>w) r[f+'_overflow']=sw;
  if (process.argv[3]) await p.screenshot({path:process.argv[3]+'/'+f.replace('.html','.png'),fullPage:true});
  await p.close(); }
 console.log(JSON.stringify(r)); await b.close(); })();
