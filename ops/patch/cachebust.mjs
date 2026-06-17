import { readFile, writeFile, readdir, rename } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
const SITE = process.argv[process.argv.indexOf('--site')+1]
const A = join(SITE,'assets')
// ficheros editados hoy a buscar (prefijos); se renombran si existen
const targets = (await readdir(A)).filter(f =>
  /^index-D3Roq4jn\.js$|^index-.*\.css$|^ScenarioComparator-.*\.js$|^Dashboard-.*\.js$/.test(f))
const map = {}
for (const f of targets){
  const buf = await readFile(join(A,f))
  const h = createHash('sha256').update(buf).digest('hex').slice(0,8)
  const nf = f.replace(/(\.[a-z]+)$/, `.${h}$1`)
  map[f] = nf
}
console.log('rename map:', JSON.stringify(map,null,0))
// reemplazar referencias en index.html + todos los .js/.css/.html
const idx = join(SITE,'index.html')
const textFiles = [idx, ...(await readdir(A)).filter(f=>/\.(js|css|html)$/.test(f)).map(f=>join(A,f))]
for (const p of textFiles){
  let s = await readFile(p,'utf8'); let ch=false
  for (const [o,n] of Object.entries(map)){ if(s.includes(o)){ s=s.split(o).join(n); ch=true } }
  if(ch) await writeFile(p,s)
}
// renombrar físicos
for (const [o,n] of Object.entries(map)) await rename(join(A,o), join(A,n))
console.log('hecho')
