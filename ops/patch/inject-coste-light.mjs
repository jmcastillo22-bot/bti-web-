#!/usr/bin/env node
/**
 * inject-coste-light.mjs — reemplaza quirúrgicamente la sección §01 "El reto"
 * (función __coste + CSS .coste-*) en un build Incubator por el rediseño CLARO.
 * Opera sobre el DIRECTORIO que se le pase (úsese sobre una copia antes que prod).
 *
 *   node inject-coste-light.mjs --site <public_html_dir>
 *
 * Refs estables del bundle: e=jsx, m=Heading. Tailwind está purgado → todo el
 * estilo va en CSS propio .coste-*. Iconos = SVG inline (no dependemos de lucide).
 */
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
const exec = promisify(execFile)
const die = (m) => { console.error('✗ ' + m); process.exit(1) }
const opt = (n) => { const i = process.argv.indexOf('--' + n); return i >= 0 ? process.argv[i + 1] : null }

const SITE = opt('site') || die('--site requerido')
const indexPath = join(SITE, 'index.html')
const html = await readFile(indexPath, 'utf8')
const entryRel = (html.match(/src="\/?(assets\/index-[A-Za-z0-9_]+\.js)"/) || [])[1] || die('no entry js')
const entryAbs = join(SITE, entryRel)

// localizar el CSS que contiene las reglas .coste-*
let cssAbs = null
for (const f of await readdir(join(SITE, 'assets'))) {
  if (f.endsWith('.css') && (await readFile(join(SITE, 'assets', f), 'utf8')).includes('coste-grid')) { cssAbs = join(SITE, 'assets', f); break }
}
cssAbs || die('no encuentro el CSS con .coste-grid')

// ── nueva función __coste() (usa e=jsx, m=Heading; SVG inline) ────────────────
const TREND = '<svg viewBox=\\"0 0 24 24\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><path d=\\"M16 17h6v-6\\"/><path d=\\"M22 17 13.5 8.5 8 14 2 8\\"/></svg>'
const BUILDING = '<svg viewBox=\\"0 0 24 24\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"><rect x=\\"4\\" y=\\"2\\" width=\\"16\\" height=\\"20\\" rx=\\"2\\"/><path d=\\"M9 22v-5h6v5\\"/><path d=\\"M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01\\"/></svg>'
const NEW_FN = `function __coste(){var R=["Las Rozas Innova","CIEM Zaragoza","Barcelona Activa","Promálaga (Málaga)","València Activa","Bilbao Ekintza"],A=["Renta","Talento","Tejido empresarial","Ciudad Grupo Santander","Clúster cuántico"],mo=function(s){return s.split(/[\\s(]+/).filter(Boolean).slice(0,2).map(function(w){return w[0]}).join("").toUpperCase()};return e.jsx("section",{id:"coste",className:"coste-section",children:e.jsxs("div",{className:"container-c",children:[e.jsx(m,{num:"01",eyebrow:"EL RETO",title:"El coste de no actuar",sub:"Sin infraestructura local de innovación, el valor que generan los activos de Boadilla —talento, renta, tejido empresarial— se materializa fuera del municipio."}),e.jsxs("div",{className:"coste-grid",children:[e.jsxs("div",{className:"coste-card coste-card--hero",children:[e.jsxs("div",{className:"coste-head",children:[e.jsx("span",{className:"coste-ic",dangerouslySetInnerHTML:{__html:"${TREND}"}}),e.jsx("h3",{children:"Fuga de talento"})]}),e.jsx("div",{className:"coste-stat",children:"~10 %"}),e.jsxs("p",{className:"coste-statlabel",children:["de quienes emigran son menores de 35 con estudios superiores ",e.jsx("span",{children:"(BBVA-Ivie)"})]}),e.jsx("p",{className:"coste-body",children:"El talento joven y cualificado se concentra donde hay oportunidades e innovación. Sin infraestructura propia, Boadilla lo exporta a otros ecosistemas."}),e.jsx("p",{className:"coste-foot",children:"3.045.966 españoles residían en el extranjero a 1/1/2025 (+4,7 % en 2024 · PERE/INE)."})]}),e.jsxs("div",{className:"coste-card",children:[e.jsxs("div",{className:"coste-head",children:[e.jsx("span",{className:"coste-ic",dangerouslySetInnerHTML:{__html:"${BUILDING}"}}),e.jsx("h3",{children:"Sin posicionamiento propio"})]}),e.jsxs("div",{className:"coste-sub",children:[e.jsxs("div",{className:"coste-panel",children:[e.jsxs("div",{className:"coste-panel-h",children:[e.jsx("span",{children:"↗ Ya lo hacen"}),e.jsx("span",{className:"coste-count",children:R.length})]}),e.jsx("ul",{className:"coste-list",children:R.map(function(r){return e.jsxs("li",{children:[e.jsx("span",{className:"coste-mono",children:mo(r)}),e.jsx("span",{children:r})]},r)})})]}),e.jsxs("div",{className:"coste-panel",children:[e.jsx("div",{className:"coste-panel-h",children:e.jsx("span",{children:"Boadilla lo tiene pero no capitaliza"})}),e.jsx("ul",{className:"coste-list coste-list--assets",children:A.map(function(a){return e.jsxs("li",{children:[e.jsx("span",{className:"coste-dot"}),e.jsx("span",{children:a})]},a)})})]})]}),e.jsx("p",{className:"coste-body",children:"Otros municipios ya vinculan su marca a la innovación. Boadilla aún no capitaliza sus activos diferenciales en un hub reconocible."}),e.jsx("p",{className:"coste-foot",children:"El Benchmark de la propuesta detalla estas diferencias de enfoque e inversión."})]})]})]})})}`

// ── nuevo CSS .coste-* (tema claro) ───────────────────────────────────────────
const NEW_CSS = `
.coste-section{position:relative;overflow:hidden;background:linear-gradient(180deg,#fff,#f4f8ff);padding-top:4rem;padding-bottom:4rem}
@media(min-width:640px){.coste-section{padding-top:5rem;padding-bottom:5rem}}
.coste-section::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(55% 50% at 8% -10%,rgba(75,117,196,.13),transparent 60%),radial-gradient(45% 55% at 105% 110%,rgba(13,77,140,.10),transparent 60%)}
.coste-section .container-c{position:relative}
.coste-grid{display:grid;gap:1.25rem;grid-template-columns:1fr}
@media(min-width:1024px){.coste-grid{grid-template-columns:5fr 7fr;align-items:stretch}}
.coste-card{position:relative;display:flex;flex-direction:column;border-radius:1.5rem;border:1px solid #e2e8f0;background:#fff;padding:1.75rem;box-shadow:0 1px 2px rgba(15,23,42,.04),0 10px 28px -14px rgba(13,77,140,.22)}
@media(min-width:640px){.coste-card{padding:2rem}}
.coste-card--hero::after{content:"";position:absolute;right:-3rem;top:-3rem;width:11rem;height:11rem;border-radius:9999px;background:radial-gradient(circle,rgba(75,117,196,.16),transparent 70%);pointer-events:none}
.coste-head{position:relative;display:flex;align-items:center;gap:.75rem}
.coste-ic{display:flex;width:3rem;height:3rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:1rem;background:#eef4ff;color:#0d4d8c;box-shadow:inset 0 0 0 1px #c7dbf5}
.coste-ic svg{width:1.4rem;height:1.4rem}
.coste-card h3{font-family:"Plus Jakarta Sans",Inter,sans-serif;font-weight:700;font-size:1.25rem;color:#0f172a;margin:0}
.coste-stat{position:relative;margin-top:1.5rem;font-family:"Plus Jakarta Sans",Inter,sans-serif;font-weight:800;font-size:clamp(3.5rem,8vw,5rem);line-height:.9;letter-spacing:-.02em;background:linear-gradient(135deg,#0a3d70,#0d4d8c 45%,#4b75c4);-webkit-background-clip:text;background-clip:text;color:transparent}
.coste-statlabel{margin-top:1rem;max-width:20rem;font-size:.875rem;line-height:1.35;color:#475569}
.coste-statlabel span{white-space:nowrap;color:#0d4d8c}
.coste-body{position:relative;margin-top:1.5rem;font-size:.95rem;line-height:1.6;color:#334155}
.coste-foot{position:relative;margin-top:auto;padding-top:1rem;border-top:1px solid #e2e8f0;font-size:.8125rem;color:#64748b}
.coste-sub{position:relative;margin-top:1.5rem;display:grid;gap:1rem;grid-template-columns:1fr}
@media(min-width:640px){.coste-sub{grid-template-columns:1fr 1fr}}
.coste-panel{border-radius:1rem;border:1px solid #e2e8f0;background:rgba(248,250,252,.8);padding:1.25rem}
.coste-panel-h{display:flex;align-items:center;justify-content:space-between;font-size:.6875rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#0d4d8c}
.coste-count{border-radius:9999px;background:#dbe8fb;padding:.05rem .5rem;font-size:.6875rem;font-weight:700;color:#0a3d70}
.coste-list{margin:.75rem 0 0;list-style:none;padding:0;display:flex;flex-direction:column;gap:.25rem}
.coste-list li{display:flex;align-items:center;gap:.625rem;border-radius:.5rem;padding:.25rem .375rem;font-size:.8125rem;font-weight:600;color:#1e293b;transition:background .15s}
.coste-list li:hover{background:#fff}
.coste-mono{display:flex;width:2rem;height:2rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:.5rem;background:linear-gradient(135deg,#d6e6f8,#fff);font-size:.6875rem;font-weight:800;color:#0a3d70;box-shadow:inset 0 0 0 1px #c7dbf5}
.coste-list--assets li{font-weight:500;color:#334155}
.coste-dot{display:flex;width:2rem;height:2rem;flex:0 0 auto;align-items:center;justify-content:center;border-radius:.5rem;background:#eef4ff;box-shadow:inset 0 0 0 1px #c7dbf5}
.coste-dot::before{content:"";width:.55rem;height:.55rem;border-radius:9999px;background:#0d4d8c}
.coste-section *{opacity:1!important;transform:none!important}
`

// ── aplicar JS: brace-match de function __coste(){...} ────────────────────────
let js = await readFile(entryAbs, 'utf8')
const at = js.indexOf('function __coste(){')
if (at < 0) die('no encuentro function __coste()')
let i = js.indexOf('{', at), depth = 0, end = -1
for (; i < js.length; i++) { if (js[i] === '{') depth++; else if (js[i] === '}') { depth--; if (depth === 0) { end = i; break } } }
end > 0 || die('no pude cerrar la función __coste')
js = js.slice(0, at) + NEW_FN + js.slice(end + 1)

// validar sintaxis ANTES de escribir
const tmp = join(tmpdir(), 'coste_check_' + process.pid + '.mjs')
await writeFile(tmp, js)
try { await exec(process.execPath, ['--check', tmp]) } catch (e) { die('sintaxis JS inválida: ' + (e.stderr || e.message)) }
await writeFile(entryAbs, js)

// ── aplicar CSS: quitar reglas viejas .coste-* y añadir las nuevas ────────────
let css = await readFile(cssAbs, 'utf8')
// quitar TODAS las reglas .coste-* previas (base + descendientes: ".coste-card p", ".coste-card h3"…)
css = css.replace(/\.coste-[A-Za-z0-9 ._:#>-]*\{[^}]*\}/g, '')
css += NEW_CSS
await writeFile(cssAbs, css)

console.log('✓ __coste() y CSS reemplazados en ' + SITE)
console.log('  js:  ' + entryRel + '  (sintaxis OK)')
console.log('  css: assets/' + cssAbs.split('/').pop())
