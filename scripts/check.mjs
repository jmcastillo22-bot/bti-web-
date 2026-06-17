import { chromium } from 'playwright'
const b = await chromium.launch({ args:['--no-sandbox'] })
const p = await b.newPage()
const errs=[]; p.on('console', m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror', e=>errs.push('PAGEERR: '+e.message))
await p.goto('https://bti.osigc.cloud/', { waitUntil:'networkidle' })
await p.waitForTimeout(1500)
const h1 = await p.$eval('h1', el=>el.textContent).catch(()=>'(no h1)')
console.log('H1:', h1.slice(0,60)); console.log('errores:', errs.length? errs.slice(0,5):'ninguno')
await b.close(); process.exit(0)
