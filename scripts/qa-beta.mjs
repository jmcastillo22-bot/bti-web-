import { chromium } from 'playwright'
const URL = 'https://beta.bti.osigc.cloud/'
const b = await chromium.launch({ args:['--no-sandbox'] })
const p = await b.newPage()
const errs=[], failed=[]
p.on('console', m=>{ if(m.type()==='error') errs.push(m.text()) })
p.on('pageerror', e=>errs.push('PAGEERR: '+e.message))
p.on('requestfailed', r=>failed.push(r.url()+' :: '+(r.failure()&&r.failure().errorText)))
const bad=[]
p.on('response', r=>{ if(r.status()>=400) bad.push(r.status()+' '+r.url()) })
await p.goto(URL, { waitUntil:'networkidle' })
await p.waitForTimeout(1800)
const h1 = await p.$eval('h1', el=>el.textContent).catch(()=>'(no h1)')
// collect all PDF download anchors
const pdfLinks = await p.$$eval('a', as => as
  .filter(a => /descargar|memoria|propuesta|pdf/i.test(a.textContent) || /\.pdf/i.test(a.getAttribute('href')||''))
  .map(a => ({ text:a.textContent.trim().slice(0,40), href:a.getAttribute('href') })))
console.log('H1:', h1.slice(0,70))
console.log('console errors:', errs.length? errs.slice(0,8):'ninguno')
console.log('requestfailed:', failed.length? failed.slice(0,8):'ninguno')
console.log('HTTP>=400:', bad.length? bad.slice(0,8):'ninguno')
console.log('PDF/download anchors:', JSON.stringify(pdfLinks,null,0))
await b.close(); process.exit(0)
