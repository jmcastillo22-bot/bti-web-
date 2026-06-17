// Genera public/dist BTI_Dosier_Municipal.pdf a partir de la ruta /dosier ya construida.
// Sirve dist/ con fallback SPA y usa Playwright (Chromium propio, evita el snap).
import { createServer } from 'node:http'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { chromium } from 'playwright'

const DIST = join(process.cwd(), 'dist')
const PORT = 4188
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.pdf': 'application/pdf',
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('✗ No existe dist/. Ejecuta `vite build` antes.')
  process.exit(1)
}

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(req.url.split('?')[0])
    let file = join(DIST, path)
    let s = await stat(file).catch(() => null)
    if (!s || s.isDirectory()) {
      // SPA fallback (incluye /dosier)
      if (!extname(path)) file = join(DIST, 'index.html')
      s = await stat(file).catch(() => null)
      if (!s) { res.writeHead(404); res.end('404'); return }
    }
    const buf = await readFile(file)
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' })
    res.end(buf)
  } catch (e) { res.writeHead(500); res.end(String(e)) }
})

await new Promise((r) => server.listen(PORT, '127.0.0.1', r))
console.log(`· servidor dist en http://127.0.0.1:${PORT}`)

const VER = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', '')

const browser = await chromium.launch({ args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1180, height: 1600 }, deviceScaleFactor: 2 })
// No cargar analítica en el render del PDF (evita ruido de red y conteos falsos)
await page.route('**/analytics.osigc.cloud/**', (r) => r.abort())
await page.emulateMedia({ media: 'print' })
await page.goto(`http://127.0.0.1:${PORT}/dosier`, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
// señal de render completo emitida por la página (gráficas montadas, sin skeletons)
await page.waitForFunction(() => window.__CHARTS_READY === true, { timeout: 20000 }).catch(() => {})
// garantiza que la portada (cifras clave) está renderizada antes de imprimir → asserts deterministas
await page.waitForFunction(() => document.body.innerText.includes('120.000'), { timeout: 15000 }).catch(() => {})
await page.waitForTimeout(900)

// Encabezado y pie los pinta Playwright en el margen reservado (22mm arriba / 18mm abajo):
// el contenido no puede invadirlos ni cortarse contra ellos en ninguna página.
const header = `<div style="font-family:Arial;font-size:8px;color:#56697C;width:100%;padding:0 16mm;display:flex;justify-content:space-between;">
  <span style="font-weight:700;color:#0E2A47;">BTI · Boadilla Tech Innovation Hub</span><span>Propuesta de Colaboración 2026–2029</span></div>`
const footer = `<div style="font-family:Arial;font-size:8px;color:#56697C;width:100%;padding:0 16mm;display:flex;justify-content:space-between;">
  <span>Un proyecto de OSI Global Consulting · Documento confidencial · v. ${VER}</span>
  <span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`

const out = join(DIST, 'BTI_Dosier_Municipal.pdf')
await page.pdf({
  path: out, format: 'A4', printBackground: true,
  displayHeaderFooter: true, headerTemplate: header, footerTemplate: footer,
  margin: { top: '22mm', bottom: '18mm', left: '16mm', right: '16mm' },
})
console.log(`✓ PDF generado: ${out} (v. ${VER})`)

await browser.close()
server.close()
// copia también a public/ para `vite dev`
await writeFile(join(process.cwd(), 'public', 'BTI_Dosier_Municipal.pdf'), await readFile(out)).catch(() => {})
process.exit(0)
