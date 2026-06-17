import { chromium } from 'playwright'
const b=await chromium.launch({args:['--no-sandbox']})
const p=await b.newPage()
await p.goto('https://bti.osigc.cloud/',{waitUntil:'networkidle'})
await p.waitForTimeout(2500)
const has=await p.evaluate(()=>!!(window.umami&&window.umami.track))
console.log('window.umami.track disponible:', has)
await b.close();process.exit(0)
