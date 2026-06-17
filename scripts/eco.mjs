import { chromium } from 'playwright'
const b=await chromium.launch({args:['--no-sandbox']})
async function shot(file,vp){const p=await b.newPage({viewport:vp});await p.goto('http://127.0.0.1:4173/#ecosistema',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1500);await p.evaluate(()=>document.querySelector('#ecosistema')?.scrollIntoView());await p.waitForTimeout(1000);await p.screenshot({path:file});await p.close();console.log('✓',file)}
await shot('/root/eco_desktop.png',{width:1280,height:1600})
await shot('/root/eco_mobile.png',{width:375,height:1400})
await b.close();process.exit(0)
