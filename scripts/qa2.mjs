import { chromium } from 'playwright'
const B='http://127.0.0.1:4173'
const b=await chromium.launch({args:['--no-sandbox']})
async function shot(path,file,vp,full=true){const p=await b.newPage({viewport:vp});await p.goto(B+path,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1800);await p.screenshot({path:file,fullPage:full});await p.close();console.log('✓',file)}
await shot('/','/root/q2_home.png',{width:1280,height:900})
await shot('/','/root/q2_home_m.png',{width:375,height:800})
await shot('/presentacion','/root/q2_pres.png',{width:1280,height:760},false)
await b.close();process.exit(0)
