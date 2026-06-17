import { chromium } from 'playwright'
const B = 'http://127.0.0.1:4173'
const browser = await chromium.launch({ args: ['--no-sandbox'] })
async function shot(path, file, vp, full = true) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 })
  await page.goto(B + path, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1500)
  await page.screenshot({ path: file, fullPage: full })
  await page.close()
  console.log('✓', file)
}
await shot('/', '/root/qa_home_desktop.png', { width: 1280, height: 900 })
await shot('/', '/root/qa_home_mobile.png', { width: 375, height: 800 })
await shot('/dashboard', '/root/qa_dashboard.png', { width: 1280, height: 900 })
await shot('/dashboard', '/root/qa_dashboard_mobile.png', { width: 375, height: 800 })
await browser.close()
process.exit(0)
