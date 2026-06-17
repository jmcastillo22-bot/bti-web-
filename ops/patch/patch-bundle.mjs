#!/usr/bin/env node
/**
 * patch-bundle.mjs — parche seguro de un bundle Vite minificado YA desplegado,
 * sin recompilar el resto del sitio. Pensado para cambios de COPY (string
 * literals) de UNA sección. Cambios estructurales fuertes: usar el fuente.
 *
 * Garantías de seguridad:
 *  - Backup timestamped FUERA de public_html (los deploys no lo arrastran).
 *  - Localiza la sección por TOKENS ESTABLES (los string-literal sobreviven a
 *    la minificación; los nombres de variable NO → nunca anclar en `e.jsx`/`m`).
 *  - Cada edit exige un nº exacto de coincidencias (expectCount). 0 o de más → ABORTA.
 *  - Valida sintaxis del JS resultante (node --check sobre copia .mjs) ANTES de escribir.
 *  - Smoke test Playwright; si falla → ROLLBACK automático.
 *  - Escritura atómica (tmp + rename). Rollback inmediato por comando.
 *
 * Uso:
 *   node ops/patch/patch-bundle.mjs apply  --site <public_html> --spec <spec.json> [--url https://bti.osigc.cloud] [--bust] [--dry]
 *   node ops/patch/patch-bundle.mjs rollback --backup <dir_de_backup>
 *   node ops/patch/patch-bundle.mjs list    --site <public_html>
 */
import { readFile, writeFile, copyFile, mkdir, rename, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createHash } from 'node:crypto'
import { join, basename, dirname } from 'node:path'
import { tmpdir } from 'node:os'

const exec = promisify(execFile)
const BACKUP_ROOT = process.env.BTI_PATCH_BACKUPS || '/opt/osigc/backups/bti_patch'

// ── args ─────────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2)
const cmd = argv[0]
const opt = (name, def = undefined) => {
  const i = argv.indexOf(`--${name}`)
  if (i === -1) return def
  const v = argv[i + 1]
  return v && !v.startsWith('--') ? v : true
}
const die = (msg) => { console.error(`✗ ${msg}`); process.exit(1) }
const ts = () => new Date().toISOString().replace(/[-:T]/g, '').slice(0, 15) // yyyymmdd_hhmmss-ish
const sha8 = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 8)

// ── resolver el bundle de ENTRADA real desde index.html (no por glob a ciegas) ─
async function resolveEntry(site) {
  const indexPath = join(site, 'index.html')
  if (!existsSync(indexPath)) die(`no existe ${indexPath}`)
  const html = await readFile(indexPath, 'utf8')
  // <script type="module" ... src="/assets/index-XXXX.js">
  const m = html.match(/src="\/?(assets\/index-[A-Za-z0-9_]+\.js)"/)
  if (!m) die('no encuentro el script de entrada (assets/index-*.js) en index.html')
  return { indexPath, html, entryRel: m[1], entryAbs: join(site, m[1]) }
}

// ── aplicar edits (búsqueda LITERAL por defecto; regex opt-in) ─────────────────
function applyEdits(content, edits) {
  let out = content
  const report = []
  for (const e of edits) {
    if (!e.find || e.replace === undefined) die(`edit "${e.id || '?'}" requiere find/replace`)
    const expect = e.expectCount ?? 1
    let count
    if (e.regex) {
      const re = new RegExp(e.find, e.flags || 'g')
      count = (out.match(re) || []).length
      if (count !== expect) die(`edit "${e.id}": ${count} coincidencias (esperadas ${expect}). ABORTADO.`)
      out = out.replace(re, e.replace)
    } else {
      count = out.split(e.find).length - 1
      if (count !== expect) die(`edit "${e.id}": ${count} coincidencias literales (esperadas ${expect}). ABORTADO.`)
      out = out.split(e.find).join(e.replace)
    }
    report.push({ id: e.id, count })
  }
  return { out, report }
}

// ── validar sintaxis del JS resultante (ESM) sin ejecutarlo ───────────────────
async function validateSyntax(code) {
  const tmp = join(tmpdir(), `bti_patch_check_${Date.now()}.mjs`)
  await writeFile(tmp, code)
  try { await exec(process.execPath, ['--check', tmp]); return { ok: true } }
  catch (err) { return { ok: false, err: (err.stderr || err.message || '').toString().slice(0, 600) } }
}

// ── smoke test con Playwright (degrada con warning si no está) ─────────────────
async function smoke(url, expectStrings = []) {
  let chromium
  try { ({ chromium } = await import('playwright')) }
  catch { return { ok: true, skipped: true, note: 'playwright no instalado — smoke OMITIDO (instálalo para CI)' } }
  const errors = []
  const b = await chromium.launch()
  try {
    const p = await b.newPage()
    p.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
    p.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
    const resp = await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
    if (!resp || resp.status() >= 400) errors.push(`HTTP ${resp ? resp.status() : 'sin respuesta'}`)
    // el sitio montó algo en #root (no pantalla blanca)
    const rootHtml = await p.$eval('#root', (el) => el.innerHTML.length).catch(() => 0)
    if (rootHtml < 500) errors.push('#root casi vacío → posible white-screen')
    const body = await p.content()
    for (const s of expectStrings) if (!body.includes(s)) errors.push(`falta texto esperado: "${s.slice(0, 40)}…"`)
    return { ok: errors.length === 0, errors }
  } finally { await b.close() }
}

// ── comandos ──────────────────────────────────────────────────────────────────
async function doApply() {
  const site = opt('site') || die('--site <public_html> requerido')
  const specPath = opt('spec') || die('--spec <spec.json> requerido')
  const url = opt('url')
  const dry = !!opt('dry')
  const bust = !!opt('bust')

  const spec = JSON.parse(await readFile(specPath, 'utf8'))
  const { indexPath, html, entryRel, entryAbs } = await resolveEntry(site)
  console.log(`· bundle de entrada: ${entryRel}`)
  const original = await readFile(entryAbs, 'utf8')

  const { out, report } = applyEdits(original, spec.edits)
  console.log('· edits aplicados:', report.map((r) => `${r.id}×${r.count}`).join(', '))

  if (dry) {
    for (const e of spec.edits) {
      const i = original.indexOf(e.regex ? '' : e.find)
      const ctx = i >= 0 ? original.slice(Math.max(0, i - 40), i + e.find.length + 40) : '(regex)'
      console.log(`\n[${e.id}] contexto ANTES:\n  …${ctx}…\n  REPLACE → ${e.replace.slice(0, 80)}…`)
    }
    console.log('\n(dry-run: no se escribió nada)')
    return
  }

  // 1) validar sintaxis ANTES de tocar producción
  const v = await validateSyntax(out)
  if (!v.ok) die(`sintaxis inválida tras el parche — NO se escribió nada.\n${v.err}`)
  console.log('· sintaxis OK (node --check)')

  // 2) backup FUERA de public_html
  const backupDir = join(BACKUP_ROOT, `${ts()}_${basename(site)}`)
  await mkdir(backupDir, { recursive: true })
  await copyFile(entryAbs, join(backupDir, basename(entryAbs)))
  await copyFile(indexPath, join(backupDir, 'index.html'))
  const manifest = { when: ts(), site, entryRel, entryAbs, indexPath, edits: report, bust }
  await writeFile(join(backupDir, 'manifest.json'), JSON.stringify(manifest, null, 2))
  console.log(`· backup: ${backupDir}`)

  // 3) escritura atómica del bundle (mismo nombre → index.html no cambia)
  let finalEntryAbs = entryAbs
  if (bust) {
    // renombrar con nuevo hash y actualizar la referencia en index.html (cache-bust real)
    const newName = `index-${sha8(out)}.js`
    finalEntryAbs = join(dirname(entryAbs), newName)
    const tmp = `${finalEntryAbs}.tmp`
    await writeFile(tmp, out); await rename(tmp, finalEntryAbs)
    const newHtml = html.split(entryRel).join(`assets/${newName}`)
    const htmlTmp = `${indexPath}.tmp`
    await writeFile(htmlTmp, newHtml); await rename(htmlTmp, indexPath)
    console.log(`· --bust: nuevo bundle ${newName} + index.html actualizado`)
    // dejar el viejo bundle en sitio no rompe nada; bórralo tras verificar si quieres
  } else {
    const tmp = `${entryAbs}.tmp`
    await writeFile(tmp, out); await rename(tmp, entryAbs)
    console.log('· bundle parcheado in-place (mismo nombre; cache nginx hasta 1 día — ver nota)')
  }

  // 4) smoke + rollback automático si falla
  if (url) {
    const s = await smoke(url, spec.smokeExpect || [])
    if (s.skipped) console.log(`· smoke: ${s.note}`)
    else if (!s.ok) {
      console.error('✗ smoke FALLÓ:', s.errors.join(' | '))
      await rollbackFrom(backupDir)
      die('ROLLBACK automático ejecutado. Producción restaurada.')
    } else console.log('· smoke OK (sin errores, #root montado, textos presentes)')
  } else {
    console.log('· (sin --url: smoke OMITIDO; revísalo manualmente)')
  }

  console.log(`\n✓ HECHO. Rollback si hace falta:\n  node ops/patch/patch-bundle.mjs rollback --backup ${backupDir}`)
}

async function rollbackFrom(backupDir) {
  const manifest = JSON.parse(await readFile(join(backupDir, 'manifest.json'), 'utf8'))
  await copyFile(join(backupDir, basename(manifest.entryAbs)), manifest.entryAbs)
  await copyFile(join(backupDir, 'index.html'), manifest.indexPath)
  console.log(`· restaurado ${manifest.entryRel} + index.html desde ${backupDir}`)
}

async function doRollback() {
  const dir = opt('backup') || die('--backup <dir> requerido')
  await rollbackFrom(dir)
  console.log('✓ rollback completado')
}

async function doList() {
  const site = opt('site') || die('--site requerido')
  const { entryRel } = await resolveEntry(site)
  console.log(`entrada actual: ${entryRel}`)
  if (existsSync(BACKUP_ROOT)) {
    const dirs = (await readdir(BACKUP_ROOT)).filter((d) => d.includes(basename(site))).sort().reverse()
    console.log(`backups en ${BACKUP_ROOT}:`); dirs.slice(0, 15).forEach((d) => console.log('  ' + d))
  }
}

const main = { apply: doApply, rollback: doRollback, list: doList }[cmd]
if (!main) die('comando: apply | rollback | list')
main().catch((e) => die(e.stack || e.message))
