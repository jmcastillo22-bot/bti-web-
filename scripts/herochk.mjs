import { chromium } from 'playwright'
const b=await chromium.launch({args:['--no-sandbox']})
const p=await b.newPage({viewport:{width:1280,height:760}})
await p.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});await p.waitForTimeout(1500)
await p.screenshot({path:'/root/g_hero.png'})
await b.close();process.exit(0)
