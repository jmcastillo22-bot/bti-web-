#!/usr/bin/env node
/**
 * prod-140-emojis.mjs — parche quirúrgico del build Incubator (prod):
 *  - 120.000 → 140.000 (12e4→14e4) y "120 k€"→"140 k€" en todos los chunks.
 *  - "No es un gasto: es capital semilla" → "No es un gasto: es una inversión".
 *  - Elimina emojis (🚀👥📈🎓★✔) — no se pueden sustituir por SVG en el bundle.
 * Opera sobre el DIRECTORIO dado (úsese sobre una copia antes que prod).
 *   node prod-140-emojis.mjs --site <public_html>
 * Valida sintaxis (node --check) de cada .js modificado ANTES de escribir.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
const exec = promisify(execFile)
const opt = (n) => { const i = process.argv.indexOf('--' + n); return i >= 0 ? process.argv[i + 1] : null }
const SITE = opt('site'); if (!SITE) { console.error('--site requerido'); process.exit(1) }

// reemplazos globales (literal). emoji→'' (con limpieza de espacio sobrante alrededor).
const REPL = [
  ['12e4', '14e4'],
  ['120 k€', '140 k€'],
  ['No es un gasto: es capital semilla', 'No es un gasto: es una inversión'],
  ['🚀', ''], ['👥', ''], ['📈', ''], ['🎓', ''], ['★', ''], ['✔', ''],
]

const dir = join(SITE, 'assets')
const files = (await readdir(dir)).filter((f) => f.endsWith('.js'))
let total = {}
for (const f of files) {
  const p = join(dir, f)
  let s = await readFile(p, 'utf8'); let changed = false
  for (const [a, b] of REPL) {
    if (s.includes(a)) {
      const n = s.split(a).length - 1
      s = s.split(a).join(b)
      total[a] = (total[a] || 0) + n; changed = true
    }
  }
  if (!changed) continue
  // validar sintaxis ESM antes de escribir
  const tmp = join(tmpdir(), `chk_${f}_${process.pid}.mjs`)
  await writeFile(tmp, s)
  try { await exec(process.execPath, ['--check', tmp]) }
  catch (e) { console.error(`✗ sintaxis inválida en ${f}: ${(e.stderr || e.message).slice(0, 300)}`); process.exit(2) }
  await writeFile(p, s)
  console.log(`· ${f} actualizado`)
}
console.log('reemplazos:', JSON.stringify(total))
