import { chromium } from 'playwright'
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
<style>
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;font-family:'Inter',sans-serif;color:#fff;
    background:#041D38;background-image:radial-gradient(circle at 18% 20%,#0D4D8C 0,transparent 42%),radial-gradient(circle at 88% 0%,#4B75C4 0,transparent 40%);
    padding:64px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
  .grid{position:absolute;inset:0;opacity:.06;background-image:linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px);background-size:60px 60px}
  .row{display:flex;align-items:center;gap:14px;position:relative}
  .brand b{font-family:'Plus Jakarta Sans';font-weight:800;font-size:24px}
  .brand span{display:block;color:#AECBF0;font-size:13px;font-weight:600;font-family:'Plus Jakarta Sans'}
  h1{font-family:'Plus Jakarta Sans';font-weight:800;font-size:62px;line-height:1.07;max-width:1000px;position:relative}
  .sub{color:#CBD5E1;font-size:24px;margin-top:18px;max-width:820px;position:relative}
  .stats{display:flex;gap:18px;margin-top:30px;position:relative}
  .s{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:16px 22px}
  .s b{display:block;font-family:'Plus Jakarta Sans';font-weight:800;font-size:30px}
  .s span{font-size:14px;color:#AECBF0}
  .foot{color:#80A3E5;font-size:16px;position:relative}
</style></head><body>
  <div class="grid"></div>
  <div class="row brand">
    <svg viewBox="0 0 48 48" width="46" height="46"><circle cx="24" cy="24" r="20" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/><rect x="16" y="26" width="4.4" height="8" rx="1.4" fill="#80A3E5"/><rect x="21.8" y="21" width="4.4" height="13" rx="1.4" fill="#80A3E5"/><rect x="27.6" y="15" width="4.4" height="19" rx="1.4" fill="#fff"/></svg>
    <div><b>BTI</b><span>Boadilla Tech Incubator</span></div>
  </div>
  <div>
    <h1>Una incubadora tecnológica para Boadilla por menos de 2 € por habitante al año</h1>
    <div class="stats">
      <div class="s"><b>120.000 €</b><span>Cuota anual</span></div>
      <div class="s"><b>≈ 1,8 €</b><span>Por habitante</span></div>
      <div class="s"><b>×5–10</b><span>Retorno objetivo</span></div>
      <div class="s"><b>60</b><span>Empleos a 3 años</span></div>
    </div>
  </div>
  <div class="foot">Propuesta de Colaboración 2026–2029 · Un proyecto de OSI Global Consulting</div>
</body></html>`
const b = await chromium.launch({ args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await p.setContent(html, { waitUntil: 'networkidle' })
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800)
await p.screenshot({ path: 'public/assets/og-bti.png' })
await b.close(); console.log('✓ og-bti.png'); process.exit(0)
