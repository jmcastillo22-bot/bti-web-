import { chromium } from 'playwright'
const b=await chromium.launch({args:['--no-sandbox']})
const p=await b.newPage({viewport:{width:1366,height:900}})  // desktop, pointer fine
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})
await p.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'})
await p.waitForTimeout(1500)
// scroll to plan
await p.evaluate(()=>document.querySelector('#plan')?.scrollIntoView())
await p.waitForTimeout(1200)
await p.screenshot({path:'/root/g_plan.png'})
await p.evaluate(()=>document.querySelector('#roi')?.scrollIntoView())
await p.waitForTimeout(1500)
await p.screenshot({path:'/root/g_roi.png'})
const gsapLoaded=await p.evaluate(()=>!!window.gsap || performance.getEntriesByType('resource').some(r=>r.name.includes('index-a9')))
console.log('errores:', errs.length?errs.slice(0,4):'ninguno')
console.log('gsap cargado en desktop:', gsapLoaded)
await b.close();process.exit(0)
