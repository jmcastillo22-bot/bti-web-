import { chromium } from 'playwright'
const b = await chromium.launch({ args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: 1280, height: 860 } })
await p.goto('https://bti.osigc.cloud/', { waitUntil: 'networkidle' })
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500)
await p.screenshot({ path: '/root/live_hero.png' })
await b.close(); process.exit(0)
