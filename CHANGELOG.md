# CHANGELOG — BTI · Boadilla Tech Innovation Hub

## 2026-06-17 — Producción: 120→140, "es inversión", emojis fuera (quirúrgico)

El owner descartó promover beta; pidió cambiar info/visuales en el build Incubator y
"eliminar los iconos si no se puede". Edición directa del bundle publicado (sin source).
- 120.000 → 140.000 (`12e4`→`14e4` ×8) y "120 k€"→"140 k€" ×4 en index/Dashboard/ScenarioComparator
  (contador "Cuota", comparador tier y `cuota`). Coste/hab ya era 2 € (rango "11,8 €" intacto).
- "No es un gasto: es capital semilla" → "No es un gasto: es una inversión".
- Emojis (🚀👥📈🎓★✔) ELIMINADOS: son strings en datos; no se puede inyectar SVG fiable en el
  bundle minificado. Las cards de Impacto quedan limpias (sin badge roto). Verificado en COPIA.
- Herramienta: ops/patch/prod-140-emojis.mjs (node --check por chunk antes de escribir).
- Verificación en vivo: HTTP 200; 0 "capital semilla"/120; "es una inversión" y 140 presentes;
  0 emojis; 0 errores de consola.
- NO hecho (estructural, inviable en bundle sin fuente): añadir Año 2 al selector/tabla de
  Impacto (prod solo tiene Año 1/Año 3) y la sección "Quién dirige BTI" en Gobernanza. Eso
  requiere el fuente Incubator (inexistente) o promover beta.
- Backup: `bti_prod_pre140emoji_20260617_172154`.
- Rollback: `rsync -a --delete /opt/osigc/backups/bti_prod_pre140emoji_20260617_172154/ /home/user/web/bti.osigc.cloud/public_html/ && chown -R user:user /home/user/web/bti.osigc.cloud/public_html`


## 2026-06-17 — Producción: §01 "El reto" rediseñada a TEMA CLARO (quirúrgico)

El owner pidió llevar a producción SOLO el rediseño de la §01 «El reto» de beta
(tema claro, mayor impacto), sin mover el resto del Incubator. Como su source está
perdido (build minificado), se editó **directamente el bundle publicado**.
- **Búsqueda de fuente**: confirmado que NO existe source Incubator fiable (file-history
  sin árbol completo; reconstrucción 2026-06-16 descartada por «moverse todo»). Vía única
  = edición quirúrgica, como las entradas previas.
- **Cambio**: reemplazada `function __coste()` por el diseño claro (cifra-héroe ~10 % con
  gradiente, logo-wall de 6 incubadoras con monograma + contador, activos con tile, label
  «Boadilla lo tiene pero no capitaliza»). CSS `.coste-*` reescrito a tema claro en
  `index-CJxViqk-.css` (Tailwind purgado → CSS propio; iconos = SVG inline). Heading sin
  `dark`. Refs del bundle `e`=jsx / `m`=Heading.
- **Gotcha resuelto**: reglas residuales `.coste-card p{color:#dbe5f3}` de la inyección dark
  previa pisaban el color (specificity 0,1,1) → la limpieza ahora borra TODAS las `.coste-*`.
- **Herramienta**: `ops/patch/inject-coste-light.mjs` (backup-safe, brace-match de __coste,
  `node --check` antes de escribir). Verificado en COPIA antes de prod.
- **Verificación en vivo**: HTTP 200; título sigue «Incubator»; `#coste` visible; `.coste-body`
  color rgb(51,65,85); **0 errores de consola**; resto del sitio intacto.
- **Backup**: `bti_prod_preCosteLight_20260617_124045`. Guarda `.theme=incubator` sellada.
- **Rollback**: `rsync -a --delete /opt/osigc/backups/bti_prod_preCosteLight_20260617_124045/ /home/user/web/bti.osigc.cloud/public_html/ && chown -R user:user /home/user/web/bti.osigc.cloud/public_html`

## 2026-06-17 — Producción: hero = contenido de beta (sin imagen de fondo)

El owner pidió traer al hero de prod la **información/botones/todo de beta EXCEPTO la imagen de
fondo**. Edición quirúrgica del bundle publicado: se reemplazó la función `qe()` (componente Hero)
por una que renderiza el contenido de beta con datos inline (importados de `content.js`: `HERO` +
`STATUS`), conservando el wrapper sin imagen (prod nunca tuvo `<img>`, solo el patrón grid → se
mantiene; no se trae el `hero-bti.webp` ni el gradiente de beta).
- **Aplicado**: eyebrow «Infraestructura municipal de innovación…», h1 «Boadilla convierte talento
  en empresas, empleo e inversión.», sub, badge de estado (STATUS beta), 4 stats (×10 · 3ª · 50
  [Counter] · 1er Clúster Cuántico, con notas), trust line. 3 botones de beta.
- **Adaptación**: el 1er botón «Ver la propuesta» apunta a `#coste` (en prod NO existe `#tesis` de
  beta). PDF→ref `v`, Cal→ref `Y`, track→`k`, Counter→`Fe` (refs del propio bundle).
- **Verificación**: `node --check` OK; **render headless en vivo 0 errores**; `#top` con h1/eyebrow/
  badge/stats/3 botones de beta, `hasImg:false`; screenshot OK.
- **Sin tocar**: nav, resto de secciones, y el objeto `f` (HERO viejo) que aún usa la portada del
  PDF/Dosier (el PDF conserva su hero antiguo; fuera de alcance «hero web»).
- **Backup**: `bti_prod_preHero_20260617_093146`. Beta intacta.

## 2026-06-17 — Producción: edición QUIRÚRGICA del build Incubator (fee 140k + §01 El reto)

El owner pidió SOLO dos cambios en producción SIN mover el resto del diseño Incubator publicado.
Como su source está perdido (solo el build minificado), NO se reconstruyó: se editó **directamente
el bundle publicado** `index-D3Roq4jn.js` (+ `HomeCharts`/`Presentacion` para el fee, + su CSS).

> Intento previo (revertido): se reconstruyó desde beta y se recortó a copia aislada `/tmp/bti-prod`,
> pero al desplegar «se movió todo» (hero/cifras/comparador del rediseño). Rollback inmediato al
> Incubator original con `bti_prod_20260617_081645`. Se rehízo en quirúrgico sobre el build real.

- **Cifra de coste** → `120.000 → 140.000` (11 cadenas literales, en 3 chunks). Derivados coherentes:
  coste/hab `1,8 € → 2 €` (anclado; el rango `11,8 €` se preservó), y el dato de la gráfica de
  financiación 2027 `municipal:120 → 140` (régimen recurrente = la cuota). 2026 (40k piloto) y 2028
  (180k expansión) intactos.
- **§01 «El coste de no actuar» (El reto)** inyectada como 1ª sección de contenido, **adaptada al
  diseño publicado**: función `__coste()` colocada junto a las secciones del bundle (mismas refs
  `e`=jsx / `m`=Heading), llamada al inicio del array de contenido (antes de Impacto), y renumeración
  de las 11 secciones existentes `01–11 → 02–12`. Estilo dark vía CSS propio `.coste-grid`/`.coste-card`
  añadido al `.css` (no depende de clases Tailwind purgadas). Contenido `COSTE` (sub + 2 tarjetas).
- **Verificación**: `node --check` del bundle OK; **render headless en vivo: 0 errores de consola**,
  `#coste` visible con 2 tarjetas, orden `top→coste→impacto→roi→…→decision`, num 01–12 sin huecos;
  fee literal 140.000 ×7 en texto, 0×120.000 headline. Screenshot OK.
- **Pendiente señalado**: el comparador de escenarios interactivo conserva sus 4 tarifas
  (80/120/180/250 k€); el tier `120.000` (computado de `cuota:12e4`) NO se tocó por estar fuera del
  alcance aprobado. Si el owner quiere alinearlo al headline 140k, es un cambio aparte.
- **Beta intacta** (`/root/bti-web` sin cambios salvo este log; sigue siendo la reconstrucción superset).
- **Backups**: original `bti_prod_20260617_081645`; pre-fee `bti_prod_preFee_20260617_082945`;
  pre-sección `bti_prod_preCoste_20260617_085310`.
- **Rollback total**: `rsync -a --delete /opt/osigc/backups/bti_prod_20260617_081645/ /home/user/web/bti.osigc.cloud/public_html/ && chown -R user:user /home/user/web/bti.osigc.cloud/public_html`
- **Nota**: producción ya NO es reproducible desde el source (build minificado hand-edited). Para
  cambios mayores habría que reconstruir el Incubator como source o promover la beta.

## 2026-06-16 — Reconstrucción del DISEÑO ANTERIOR (Incubator) + cifras validadas · beta

Decisión del owner: producción debe llevar el **diseño anterior «Incubator»** con **solo
las cifras/datos validados** de la beta (no el rediseño Innovation Hub). Como el source del
Incubator se había perdido (solo quedaba el build minificado), se **reconstruye como código
fuente** y se le inyectan las cifras validadas.
- **Acción inmediata:** se revirtió producción al Incubator (rollback del promote anterior).
- **Reconstrucción (en beta):** IA del Incubator restaurada — Hero (incubadora · 2 €/hab ·
  fee 140k · ×10 · 50 empleos) → Impacto esperado → Retorno → Ecosistema → Evidencia
  (qué hacen los mejores + benchmark + coste/hab + brecha) → Programa (paquete + 7 módulos +
  embudo + mix) → **Inversión** → Plan 2026-2029 → Qué dirá la prensa → Gobernanza y
  dirección (+ organigrama + cita CEM + director con foto) → Cuadro de mando KPIs (económicos
  + políticos) → Riesgos → FAQ → Decisión.
- **Comparador (decisión owner):** sustituye los escenarios 80/120/180/250 por un
  **comparador por años** — **misma cifra cada año (140.000 €, constante)** + **lo que se
  ofrece cada año** (Año 1/2/3) + **gastos por partida** del fee (Dirección 50k · Mentoría
  42k · Comunicación 20k · Seguimiento 16k · Operación 12k = 140.000 €). Sin equity
  («capital semilla» → apalancamiento ×10).
- **Cifras validadas aplicadas:** fee fijo 140.000 €/año, 2 €/hab (sin 1,8/2,06), KPIs
  6/12/18 · 15/30/50 · 0,5/1,2/2,5 M€ · 2/5/9, KPIs políticos (coste 2 €), benchmark sin
  Pozuelo. Foto del director + versión larga en PDF; metas/app-shell saneados.
- **Verificación (beta):** orden Incubator correcto; comparador por años funcional
  (Año1↔Año3); ausentes 1,8/2,06/«capital semilla»/escenarios/80 k€; **Lighthouse A11y 100 ·
  Best-practices 100 · Perf 85-90 · SEO 66 (noindex)**; contrast y heading-order OK; 0 errores.
  Build PDF 35 págs A4. Deploy beta (backup `beta_bti_20260616_131208`). Source Innovation Hub
  preservado en `bti_innovationhub_src_20260616_130408.tar.gz`.
- **Producción**: sigue en el Incubator ORIGINAL (cifras antiguas) a la espera de tu OK para
  promover esta reconstrucción.

### Adenda · ajustes puntuales (mismo día)
- **Director (§Gobernanza)**: reescrito el bloque «Primero» (más de 30 años · transformación y
  excelencia operativa · Nestlé en América · 12 consultores + 100 planificadores). Web y PDF.
- **§03 Impacto esperado**: la tabla añade la columna **Año 2** (12 · 30 · 1,2 M€ · 5 · 6 · 8).
- **§05 Qué es BTI**: la foto del clúster se sustituye por el **logo BTI + nombre** (panel navy,
  mismo espacio); texto de «Las verticales del programa» reescrito (intro + «Verticales
  prioritarias» con Fintech/Deeptech/Cuántica/IA/Sostenibilidad + cierre). La imagen del
  clúster se conserva en §06 Ecosistema. Build/deploy beta; 0 errores. Producción intacta.

### Adenda · textos exactos + pasada de craft con skills de diseño (mismo día)
- **Textos (literal del owner):** Hero → eyebrow «Infraestructura municipal de innovación»,
  h1 «Boadilla convierte talento en empresas, empleo e inversión.», nuevo sub y **nuevas
  cifras** (×10 retorno · 3ª renta de España · 50 empleos a tres años · 1er Clúster Cuántico).
  §01 Coste → nuevo intro + Fuga de talento reescrita + «Falta de posicionamiento propio».
  §02 Tesis → claim/body y 4 mensajes reescritos. App-shell/metas alineados.
- **Skills usadas** (`impeccable`, `emil-design-eng`, `design-taste-frontend`): *Design Read* =
  servicio público / audiencia trust-first → dials de baja varianza y motion (el propio
  framework antepone el constraint institucional a la estética). Aplicado, tono institucional:
  - **Eliminados los «side-stripe borders»** (`border-l-4` como acento de color — prohibición
    absoluta de impeccable) en 6 callouts → borde completo + tinte (más limpio y formal).
  - **Tipografía**: `text-wrap: balance` en h1-h3 y `text-wrap: pretty` en prosa.
  - Verificado craft base ya presente (`:focus-visible` global, `:active` en botones,
    `prefers-reduced-motion` que apaga toda animación, sin gradient-text).
  - **Decisión deliberada**: se conservan numeración 01-16 y eyebrows por sección — en una
    *memoria/propuesta municipal numerada* son estructura legítima (el constraint público
    manda, como confirma la propia design-taste skill).
- Verificación: Lighthouse **A11y 100 · BP 100 · Perf 88**; contrast/heading-order OK; 0
  errores. Deploy beta (backup `beta_bti_20260616_162616`). Producción intacta.

### Adenda · paridad de texto web ↔ PDF (mismo día)
El owner detectó que el texto de la web no coincidía con el del PDF descargado. Causa: la web
ocultaba contenido (acordeones plegados) y mostraba la bio CORTA del director, mientras el PDF
lo desplegaba todo y mostraba la bio LARGA. Fix: la web ahora muestra el contenido íntegro
(= PDF).
- **Director**: versión LARGA estructurada (Primero/También/Y enseñó/Hoy + Trayectoria) en
  web y PDF (eliminado el split `useIsPrint`; eyebrow a `brand-700` para AA).
- **Acordeones**: nuevo prop `openAll` en `Accordion` → **método (7 módulos) y FAQ** salen
  desplegados en web; **Riesgos** abre todos. La web muestra el mismo texto que el PDF.
- Verificación: web 26k→30k chars (todo visible); body coincide con el PDF (director largo,
  método 7, FAQ abierto en ambos). La diferencia de chars restante con el PDF son los
  encabezados/pies repetidos por página (×42) + portada, no contenido. Lighthouse A11y 100 ·
  BP 100 · Perf 89; contrast/heading-order OK; 0 errores. Deploy beta. Producción intacta.

### Adenda · superset «todo junto» (mismo día)
A petición del owner: incorporar a beta **todos los títulos/módulos previos eliminados** al
reconstruir el Incubator, **incluido el título del hero anterior**, respetando todas las
reglas validadas previas.
- **Re-añadidos** (versiones del Innovation Hub, ya conformes a las reglas): **El coste de no
  actuar** (§01), **Tesis** (§02), **Qué es BTI** (§05, con «Qué conecta BTI» + verticales
  fintech/deeptech/cuántica + diagrama «Cómo funciona» de 5 pasos) y **Modelo de financiación**
  (§09, «dos fuentes para distinto fin», sin «bolsillos»).
- **Hero**: h1 restaurado al título anterior «BTI Boadilla convierte talento en empresas,
  empleo e inversión.»; el título Incubator se conserva en el subtítulo (no se pierde ninguno).
- **Orden superset (18 secciones)**: Hero · Coste · Tesis · Impacto · Retorno · Qué es BTI ·
  Ecosistema · Evidencia · Programa · Modelo de financiación · Inversión · Plan · Prensa ·
  Gobernanza · KPIs · Riesgos · FAQ · CTA. Renumerado 01-16.
- **Verificación (beta)**: orden correcto; secciones recuperadas presentes; ausentes
  2,06/bolsillo; **Lighthouse A11y 100 · BP 100 · Perf 82 · SEO 66 (noindex)**; contrast y
  heading-order OK; 0 errores. Build PDF 42 págs A4. Deploy beta (backup
  `beta_bti_20260616_133105`). Producción intacta.

## 2026-06-16 — Promoción a PRODUCCIÓN (cifras reales)

Producción `bti.osigc.cloud` actualizada con la versión beta definitiva (Innovation Hub,
modelo fee fijo). Sustituye al diseño anterior «Incubator» (cuota 120k / 1,8 € / escenarios /
«capital semilla»), que quedaba como estado de espera.
- **Promoción**: backup del prod anterior (`/opt/osigc/backups/bti_prod_prePromote_20260616_124314`),
  luego `rsync --delete dist → prod`. Beta sincronizada al mismo build. robots/noindex
  preservados (sitio privado; para hacerlo público, quitar `<meta robots noindex>`).
- **Saneado de `index.html` (metas + app-shell)**: eliminado «2,06 €» (→ «2 €») de meta
  description, og y twitter; eliminado «140.000 €» del app-shell crítico y actualizado su
  h1/sub al hero nuevo (sin flash del tagline antiguo). JSON-LD sin cifras.
- **Verificación en producción (en vivo):** orden de secciones correcto; **140.000 € solo en
  Inversión**; ausentes 2,06 / bolsillo / capital semilla / 120.000; director con foto;
  `/dosier`, `/fuentes.html`, PDF y foto 200. **Lighthouse: A11y 100 · Best-practices 100 ·
  Perf 88 · SEO 66** (noindex); 0 errores de consola, 0 requests fallidos, 0 HTTP≥400.
- **Rollback** (si hiciera falta): `rsync -a --delete /opt/osigc/backups/bti_prod_prePromote_20260616_124314/ /home/user/web/bti.osigc.cloud/public_html/ && chown -R user:user …`.

## 2026-06-16 — Foto del director + versión larga en PDF + PDF completo A4 · solo beta

- **Foto del director**: `ETNA 2020 foto.jpeg` (José M. Castillo en la Comisión Europea)
  → `/assets/director-etna.webp` (560×655, 15,9 KB), sustituye el placeholder de iniciales
  en «Quién dirige BTI». `loading=lazy`, dimensiones explícitas, `alt` descriptivo.
- **Versión larga del director en el PDF**: de `BTI_Director_Programa.pdf` se incorpora la
  biografía estructurada (Primero/También/Y enseñó/Hoy + «Trayectoria verificable»). En
  **pantalla** se mantiene la versión web (corta); en **PDF/dosier** se renderiza la versión
  larga (vía `useIsPrint`). Datos en `DIRECTOR.bioLargo`/`intro`/`trayectoria`/`foto`.
- **PDF completo, A4, sin cortes**: el dosier autogenerado (`/dosier` → Playwright) contiene
  todas las secciones de la web; el bloque largo del director fluye limpio entre páginas
  (24→25) sin recortes (verificado renderizando las páginas). `@page A4`, `break-before:page`
  por sección, `break-inside:avoid` en bloques/filas; bloques `Primero…Hoy` marcados
  `print-block`. **Encabezado del PDF corregido**: «Boadilla Tech ~~Incubator~~ → Innovation Hub».
- Verificación: build OK (PDF **29 págs**, A4, verify estable). Deploy beta (backup
  `beta_bti_20260616_115828`). **Lighthouse: A11y 100 · Best-practices 100** (image-alt OK),
  foto servida `image/webp` 200, 0 errores de consola. Web muestra versión corta; PDF, la larga.
- **Pendientes cerrados**: foto del director ✓; PDF con versión larga ✓; el enlace de
  descarga (hero/CTA/footer) ya apunta al PDF completo `/BTI_Dosier_Municipal.pdf`.

## 2026-06-16 — Reestructuración «prompt final» · solo beta

Reordenación y reescritura completas en beta (producción intacta). Lenguaje visual
mantenido (navy/cian, Inter, componentes), responsive y **AA (a11y Lighthouse 100)**.

**Nuevo orden (12):** Hero · El coste de no actuar · Tesis · Qué es BTI (consolida «Cómo
funciona») · Benchmark · Modelo de financiación · Impacto y retorno · Inversión ·
Gobernanza y dirección · FAQ · CTA · Footer. **Eliminadas/fusionadas:** Por qué Boadilla
(+ tabla posición municipal), Ecosistema, Cómo funciona, Retorno, Prensa, Plan, Riesgos,
Fuentes (→ enlace en footer).

**Reglas globales aplicadas:**
- «140.000 €» aparece **solo en Inversión** (verificado por sección: único hit en `#inversion`).
- Coste por habitante mostrado como **«2 €»** (sin decimales), incl. chip del conversor.
- Fintech ya **no** se singulariza: bloque «Las verticales del programa» (fintech, deeptech,
  cuántica, IA, sostenibilidad). Eliminada la FAQ «¿Es un hub fintech?».
- **Sin «bolsillos»** en ninguna parte (modelo y gráficas reescritos).
- Eliminada la sección de stats «Por qué Boadilla» y su tabla comparada.

**Por sección:**
- **Hero:** tagline «BTI Boadilla convierte talento en empresas, empleo e inversión.»;
  sub con «2 € por habitante»; sin 140.000/2,06; quitada la línea de fuente embebida.
- **Coste de no actuar** (1ª de contenido): 2 tarjetas — Fuga de talento (regional/nacional/
  internacional, PERE/INE 3.045.966 +4,7 %, BBVA-Ivie ~10 % <35 con estudios sup., con el
  matiz de disparidad) y Sin posicionamiento propio (remite a Benchmark). Sin 22@ ni
  talento internacional.
- **Qué es BTI:** «conecta» +Formación profesional; verticales (no fintech aislada);
  proceso descubrimiento→…→impacto como **diagrama de 5 pasos** con iconografía; imagen
  del Clúster reubicada aquí.
- **Benchmark:** sin Pozuelo; casos con coste/financiación (CIEM, Las Rozas ~3,9 M€, La
  Nave ~7,7 M€, BlueChem ~11 M€, Promálaga 1,74 M€).
- **Modelo de financiación:** «dos fuentes para distinto fin» (operación del hub vs
  inversión que captan las startups), sin tarjetas A/B, sin «limitación estructural» ni
  «cómo lo ve Intervención»; mensaje clave de rendición trimestral.
- **Impacto y retorno** (fusión): selector KPIs Año 1/2/3 + barras (6/12/18 · 15/30/50 ·
  0,5/1,2/2,5 M€) + ×10 + **6 titulares de rédito municipal** + detalle KPIs económicos/
  políticos. Etiqueta «objetivos de impacto, no garantías».
- **Inversión** (única con 140.000 €): «modelo escalable por años» (sustituye escenarios);
  tabla **Evolución del programa** (fee constante) y tabla **Gastos por partida**
  (orientativa, suma 140.000 €); coste **2 €/hab**; Vivero vs BTI; contratación + cautela;
  callouts **Alerta/Éxito** rediseñados (icono, borde lateral, misma altura, móvil OK).
- **Gobernanza y dirección:** triple hélice + rendición trimestral + **cita del ángulo CEM**
  + bloque **«Quién dirige BTI»** (José M. Castillo, titular + bio web exacta; foto
  placeholder con iniciales, marcada «pendiente»).
- **FAQ:** sin fintech; conserva contratación y «¿qué pasa si no se cumplen los objetivos?».
- **Transparencia:** notas/fuentes embebidas eliminadas de las secciones; **`/fuentes.html`**
  nuevo (caveats + fuentes + anexo) enlazado solo desde el footer.
- Tablas mejoradas (cabecera navy, filas alternas, columna destacada, tabular-nums) vía
  `ResponsiveTable`. Iconos lucide por sección y contadores conservados.

**Verificación:** build `build:full` OK (PDF 28 págs, A4, verify estable). Deploy beta
(backup `beta_bti_20260616_112551`). **Lighthouse móvil: Perf 90 · A11y 100 · Best-practices
100 · SEO 66** (noindex intencional); color-contrast y heading-order OK; CLS 0,014; **0
errores de consola, 0 requests fallidos, 0 HTTP≥400**; orden de secciones, regla de 140.000
y ausencia de bolsillo/2,06 verificados en vivo. `verify-dossier.sh` endurecido
(here-strings anti-SIGPIPE + assert de epígrafe case-insensitive). **Producción intacta.**

**Pendientes:** (1) foto real del director (hoy placeholder con iniciales); (2) PDF de la
memoria con la versión LARGA de «Quién dirige BTI» — el PDF actual se autogenera de `/dosier`
e incluye la versión web; (3) confirmación del owner para promover a producción.

## 2026-06-16 — Mejora visual institucional (iconografía + contadores) · solo beta

Filtro estricto de tono institucional (público Alcaldía/Intervención), sin marketing
agresivo, sin liquid glass ni bandas de imagen. Producción intacta.

- **Iconografía `lucide-react`** (línea, no relleno): icono coherente por sección en el
  eyebrow de `Heading` (18 secciones). Incluye los dominios pedidos — Atom (clúster),
  Wallet/Landmark (fondos/finanzas), Building2 (empresa), Scale (gobernanza),
  GraduationCap (universidad/método). Se **añade** el icono al eyebrow conservando el
  texto de la etiqueta (más legible para el público institucional que icono solo).
- **`Counter.jsx` en cifras de KPIs**: tarjetas de la sección KPIs animan al entrar en
  viewport y **reaniman al cambiar de año** (remontaje por `key={s.key-year}`). El hero
  ya usaba Counter. `useCountUp` respeta `prefers-reduced-motion` y print (valor directo).
- **2 imágenes nano-banana de prueba** (sobrias, abstractas, sin personas/stock/logos,
  navy+cian): fondo de hero (malla de innovación, 1920×1072, **23,8 KB** WebP) y Clúster
  Cuántico (retícula de qubits, 1200×896, **63,8 KB** WebP). En `/root/bti-web/_samples/`,
  **NO integradas** — pendientes de validación del owner.
- **Fix colateral** `scripts/verify-dossier.sh`: `echo "$TXT" | grep -q` con `pipefail`
  daba SIGPIPE (grep cierra el pipe al primer match) → el gate fallaba aleatoriamente en
  PDFs grandes. Cambiado a here-strings (`grep -q … <<<"$TXT"`). Estable 3/3.
- **Lighthouse móvil (beta):** A11y **94**, Best-practices **100** (estables); SEO **63**
  (noindex intencional, preexistente). Performance **ruidoso 77–91** (TBT 247–733 ms):
  **no establemente ≥90**, pero **sin regresión** por estos cambios (baseline ya 74–85).
  Causa: contenido del superset (4 gráficas recharts + comparador) + contención de CPU del
  VPS. Iconos (tree-shaken) y contadores (rAF) añaden coste despreciable.
- Deploy beta (backup `beta_bti_20260616_100342`). QA: 18 iconos en eyebrows, contadores
  OK, 0 errores de consola. PDF 45 págs (iconos SVG imprimen bien).

### Adenda · imágenes integradas (validadas por el owner)
- **Fondo de hero** (`/assets/hero-bti.webp`, 1920×1072, 23,8 KB): capa `object-cover
  object-right opacity-50` + scrim `bg-gradient-to-r from-#072D54` para legibilidad del
  texto a la izquierda. `loading=lazy`, `decoding=async`, `alt=""` `aria-hidden` (decorativa).
- **Clúster Cuántico** (`/assets/cluster-cuantico.webp`, 1200×896, 63,8 KB): cabecera de la
  tarjeta «Track Quantum & Deep Tech» (§Ecosistema), `alt` descriptivo (imagen con
  significado). `loading=lazy`, dimensiones explícitas.
- QA: ambas 200 `image/webp`; **A11y 95** (image-alt OK), **Best-practices 100**,
  **CLS 0,014** (sin salto de layout), 0 errores. Performance en la misma banda ruidosa
  (optimización aplazada por decisión del owner). Deploy beta (backup
  `beta_bti_20260616_101256`). PDF 45 págs, 3,18 MB (incluye el clúster en el dosier).

## 2026-06-16 — Revert de producción al diseño anterior + beta = fusión consolidada

Dos partes, decisión del owner (revert prod confirmado + fusión reescrita a fee fijo).

**Parte 1 · Producción revertida al diseño anterior «Incubator».** `bti.osigc.cloud`
restaurado al diseño previo (modelo cuota 120 k€ / 1,8 €/hab / escenarios / framing
«capital semilla», con `ScenarioComparator`) desde el backup `bti_prod_20260615_111013`
(build del 10-jun, última versión del Incubator en prod). Backup del prod actual antes
de revertir: `bti_prod_preRevert_20260616_081001`. QA: 200, H1 «Una incubadora
tecnológica…», NAV antiguo, 0 errores de consola/red.

**Parte 2 · Beta = superset de ambos diseños, todo junto y actualizado a fee fijo.**
La beta mantiene sus secciones (Innovation Hub) **y recupera las del diseño anterior que
faltaban**, reescritas al modelo vivo (fee fijo 140 k€, 2,06 €/hab, sin equity; cifras de
la Memoria). El source del diseño anterior se había perdido (sobrescrito el 14-jun): las
secciones se reconstruyeron extrayendo el texto del build antiguo renderizado.
- **Secciones nuevas:** §03 **El ecosistema de Boadilla** (recursos en marcha: CEM/Club/
  Ruta/Semana/Asesoría/Clúster + flujo Recursos→Capa BTI→Resultados + tabla «Hoy en
  Boadilla / Qué aporta BTI» + Track «Quantum & Deep Tech» + «Complementario, no
  competidor») y §09 **Retorno para el Ayuntamiento** («No es un gasto: es inversión que
  se apalanca», 4 tarjetas + ×10 objetivo, **sin** equity/«capital semilla»).
- **Ampliaciones:** §06 Cómo funciona → «Un paquete cerrado» (fee 140 k€ + qué incluye +
  servicios opcionales); §07 Benchmark → «coste/habitante» + contexto noroeste + tabla
  «Por qué BTI es distinto»; §10 KPIs → desplegable «Cómo se mide…» con KPIs **económicos**
  y **políticos/institucionales** (coste 2,06 €, eventos, patrocinadores, satisfacción).
- **FAQ** ampliada con preguntas «de concejal» (¿duplica el CEM?, ¿vivero propio?, ¿qué
  obtiene el ciudadano?, permanencia, universidad). NAV +«Ecosistema». Secciones añadidas
  también al deck `/presentacion` (10→**20** slides) y al dosier/PDF.
- Renumeración de secciones 01→16. `content.js` único origen de datos (bloques
  ECOSISTEMA/RETORNO/PAQUETE/BENCH_COSTE/BTI_DISTINTO/KPIS_POLITICOS).
- Build `npm run build:full` OK (863 módulos; PDF 41 págs, 2,4 MB, A4, verify OK).
  Deploy beta (backup `beta_bti_20260616_082451`). QA en vivo: home/deck/dashboard/dosier/
  PDF 200; **0 errores de consola, 0 requests fallidos**; todas las secciones nuevas
  presentes; **0 rastros del framing antiguo** (capital semilla / 120.000 / 1,8 € / ×5 /
  equity municipal ausentes). **Producción NO promovida** (queda en el Incubator anterior).

### Adenda · superset completo en beta (mismo día)
A petición del owner («ver todo junto antes de definir la versión final»), se añaden a
beta los puntos restantes del Incubator aunque dupliquen los de beta, todos a fee fijo:
- **§09 Retorno** → banda «Lo que Boadilla podrá presentar públicamente» (4 destacados Año 3
  + tabla Impacto Año 1 vs Año 3, cifras fee-fijo 18/50/2,5 M/9).
- **§07 Benchmark** → bloque «Qué hacen los mejores» (Incuba/Las Rozas, La Nave, buenas
  prácticas europeas).
- **§13 Gobernanza** → organigrama operativo (Comité → Dirección/Incubación/Mentores/
  Plataforma/Alianzas + features de estructura externalizada).
- Datos `content.js`: IMPACTO_ESPERADO / MEJORES / GOBERNANZA_ORG. Build OK (PDF 43 págs).
  QA: bloques presentes, **0 cifras del modelo viejo** (120.000/1,8 €/×5/3 M€/capital
  semilla ausentes), 0 errores, deck 20/20. Deploy beta (backup `beta_bti_20260616_083556`).
### Adenda 2 · TODAS las secciones a beta (mismo día)
A petición del owner («lleva todas las secciones a beta»), se porta también lo que
quedaba fuera por ser modelo de cuota variable:
- **§14 Inversión** → bloque **«Modelo escalable por escenarios»**: comparador interactivo
  recuperado del Incubator (80/120/180/250 k€ con desglose por 6 partidas —Dirección/
  Captación/Mentores/Plataforma/Eventos/Medición—, tag y descripción por tramo) +
  **escalado presupuestario 40→120→180→250 k€**. Datos exactos extraídos del build antiguo
  (`ScenarioComparator-i1e1HMD8.js` + `index`), nuevo chart `ScenarioStacked` (recharts,
  barras apiladas) reusando `PARTIDA_COLOR`. Etiquetado como **alternativa**; intro y nota
  aclaran que la propuesta vigente es el fee fijo de 140.000 €. Datos `content.js`:
  ESCENARIOS. Build OK (PDF 45 págs). QA: comparador monta (2 recharts en Inversión),
  clic en 250 k€ → total 250.000 €, 0 errores. Deploy beta (backup `beta_bti_20260616_084712`).
- Con esto **beta = superset completo** de ambos diseños (Innovation Hub fee-fijo +
  Incubator), todo junto para definir la versión final. Producción sigue en el Incubator.

## 2026-06-15 — Deck `/presentacion` alineado con todos los módulos de producción · solo beta

Solo beta (`beta.bti.osigc.cloud`); **producción intacta**. Backup beta
`beta_bti_20260615_141109`. Objetivo: que la presentación final refleje todos los
módulos actualizados del home de producción para poder decidir el guion definitivo.

- **Deck pasa de 10 → 18 diapositivas**, espejo completo del orden del home de prod.
  Añadidos los módulos que faltaban: **Qué es BTI**, **El método, módulo a módulo**
  (7 módulos), **Gestión de riesgos**, **¿Quién dirige esto?**, **Qué dirá la prensa**,
  **Preguntas frecuentes**, **Fuentes** y cierre **Decisión** (CTA reunión + PDF). Todas
  reutilizan los componentes de `Sections.jsx`, así que heredan automáticamente las
  cifras de `content.js` (sin duplicar datos). El deck es ahora el home íntegro en modo
  diapositiva navegable con teclado.
- QA en vivo: `/ /presentacion /dashboard /dosier` + PDF → 200; recorrido completo de las
  18 diapositivas con teclado → **0 errores de consola, 0 requests fallidos**; `noindex`
  y PDF intactos. Backup beta `beta_bti_20260615_142119`. Rollback:
  `rsync -a --delete <backup>/ <docroot>/ && chown -R user:user <docroot>`.

## 2026-06-15 — Pasada de limpieza (más cerca del diseño anterior)

Publicado en producción y beta (backup prod `bti_prod_20260615_120658`). Sin recortar
contenido: solo se reorganiza/colapsa para un ritmo más limpio.

- **§05 · fusión de las 5 fases con los 7 módulos**: eliminada la tira redundante de 5
  fases; el recorrido queda representado una sola vez por «El método, módulo a módulo»
  (7 módulos con entregables + KPI), con el flujo captación→…→escalado en la entradilla.
- **§08 KPIs aligerado**: «Cuadro completo de KPIs» (+ nota) y «Validación frente a casos
  reales» pasan a un desplegable **«Detalle de KPIs»** (cerrado por defecto; abierto en
  print/PDF). A la vista quedan cards + 2 gráficas + caja ×10.
- **Ritmo unificado**: subtítulos de sección homogeneizados a `mb-4 mt-12 text-xl`.
- `PIPELINE` ya no se renderiza en la home (sigue exportado para el dosier). QA prod/beta:
  200, `noindex`/PDF intactos, **0 errores de consola/red**.

## 2026-06-15 — Trayectoria financiera + §12 al estilo «presupuesto» anterior

Publicado en producción y beta (backup prod `bti_prod_20260615_115931`).

- **Nueva «Trayectoria financiera a 3 años» (§12)**: gráfico **fee municipal constante
  (140 k€) vs cofinanciación captada para el Ayuntamiento** (100 → 400 → 800 k€); la
  cofinanciación supera al fee desde el Año 2. Nuevo chart `TrajectoryBars` (Recharts,
  k€) + datos `TRAYECTORIA/_NOTA`.
- **§12 reordenado al flujo limpio del diseño anterior** («Un presupuesto transparente y
  escalable»): fee → Trayectoria → Vivero propio vs BTI → Calculadora → Contratación →
  Cautela jurídica. Mantiene la profundidad/argumentación del modelo nuevo.
- QA prod/beta: 200, `noindex` y PDF intactos, **0 errores de consola/red**.

## 2026-06-15 — Publicación a producción + detalle programa/financiero

Publicado en **producción (`bti.osigc.cloud`)** y beta. `noindex` preservado.

- **Encabezados de sección a la izquierda y a ancho completo** (revertido el centrado
  de la iteración previa; hero también vuelve a la izquierda). `Heading` no-center usa
  `w-full` en vez de `max-w-3xl`.
- **§05 «el programa BTI», recuperado del diseño anterior y al modelo fee-fijo**:
  «El método, módulo a módulo» (7 módulos Lean Startup, cada uno con entregables y un
  KPI, en acordeón) + «Embudo de selección» (50→20→10→6) + «Mix objetivo de la cohorte».
- **§12 modelo financiero ampliado**: comparativa **«Vivero propio vs. BTI»**
  (coste anual, puesta en marcha 90 días vs 18-24 meses, personal, riesgo), actualizada
  a 140.000 € de fee fijo.
- Datos nuevos en `content.js`: `METODO`, `EMBUDO`, `COHORTE_MIX/_NOTA`, `VIVERO/_NOTA`.
  Origen: backup del diseño anterior de prod, recifrado al modelo de la Memoria.
- Deploy con backups: `bti_prod_20260615_114134` (prod) y `beta_bti_20260615_113825`.
  QA en vivo (prod y beta): 200, **0 errores de consola/red**; §05 con 7 módulos,
  §inversión con comparador Vivero/BTI. Rollback:
  `rsync -a --delete <backup>/ <docroot>/ && chown -R user:user <docroot>`.

## 2026-06-15 — Iteración de presentación (modelo «producción») · solo beta

Reskin de presentación sobre la beta, tomando como referencia el modelo de la web
de producción (títulos centrados, secciones más visuales y resumidas). **Sin tocar
producción.** Contenido y cifras siguen saliendo de `src/data/content.js` (Memoria).

- **Títulos centrados** en todo el sitio: `Heading` pasa a `center` por defecto y el
  hero (y su app-shell crítico inline) se centra (eyebrow, H1, sub, CTAs, stats).
- **§05 Cómo funciona / §06 Benchmark**: datos verificados al día contra la Memoria
  (idénticos al PDF). §06 gana un **callout visual** (90 % supervivencia CIEM ·
  7,7 % media española · 33 % con patente) sobre la tabla.
- **Nueva §10 · Gestión de riesgos**: «Riesgos acotados a hitos verificables»,
  acordeón con píldora de severidad (Alto/Medio) + mitigación por riesgo (5 riesgos
  reescritos al modelo fee-fijo, incl. cautela jurídica de fraccionamiento).
- **§11 · ¿Quién dirige esto?** (antes «Gobernanza»): organigrama de triple hélice +
  **tarjeta de cuadro de mando** con KPIs de ejemplo (18 / 50 / 2,5 M€) y CTA al
  dashboard demo.
- **Nueva §13 · Rédito político · «Qué dirá la prensa»**: grid de titulares
  ilustrativos por categoría (Economía local, Empleo, Inversión, Deep tech,
  Territorio), refrescados al modelo (2,06 €/hab, 50 empleos, ×10, Clúster Cuántico).
- Renumeración: Inversión §12, FAQ §14. Orden: …Plan → Riesgos → ¿Quién dirige? →
  Inversión → Prensa → FAQ.
- Build `npm run build:full` OK (863 módulos; PDF 29 págs regenerado). Desplegado en
  beta (`rsync --delete`, backup en `/opt/osigc/backups/beta_bti_20260615_110610`).
  QA en vivo: index/PDF/assets 200, **0 errores de consola, 0 requests fallidos**.

## 2026-06-15 — Verificación beta `beta.bti.osigc.cloud`

- **Docroot confirmado:** `/home/user/web/beta.bti.osigc.cloud/public_html/`
  (vhost `/etc/nginx/conf.d/beta.bti.osigc.cloud.conf`, SSL propio, `noindex`).
- **Serving OK:** `index.html` 200; todos los assets/fonts referenciados 200;
  ningún chunk JS/CSS huérfano; `BTI_Dosier_Municipal.pdf` 200 (`application/pdf`,
  1,5 MB). QA headless (Playwright): **0 errores de consola, 0 requests fallidos,
  0 respuestas ≥400**, React monta el H1.
- **Enlaces de descarga:** NO existen `href="#"` pendientes. Los 4 botones de
  descarga (Hero, Nav, menú móvil, Footer, cierre) ya apuntan a
  `/BTI_Dosier_Municipal.pdf` vía `PDF_PATH` (`src/data/content.js`) y el PDF
  está presente y servido. El único `#` es `#tesis` (ancla interna «Ver la
  propuesta»), intencional. **Nada que sustituir.**
- **Pendiente para promover a producción** (`bti.osigc.cloud`):
  1. Validación explícita del owner sobre la beta.
  2. `promote.sh`/`rollback.sh` actuales apuntan a `beta.osigc.cloud → osigc.com`
     (NO a bti); requieren versión bti-específica con backup previo de
     `/home/user/web/bti.osigc.cloud/public_html` antes de sincronizar.

## 2026-06-14 — Iteración: concisión, interactividad y menú

- **Copy más conciso y directo** en todas las secciones (dosier: 32 → 29 págs).
- **Menú consolidado por tema** (11 → 6 enlaces cortos): Reto · BTI · Evidencia ·
  Modelo · Impacto · FAQ.
- **Interactividad recuperada (compatible con el modelo de fee fijo):**
  - Calculadora **coste por habitante** (fee fijo 140 k€ ÷ población; presets).
  - Sección **Plan de ejecución** (§10) con **timeline animada al scroll** (GSAP) y
    umbrales de alerta/éxito.
  - **Apalancamiento** con contador animado (scroll-pin) ×10, etiquetado como objetivo.
  - **Marquee** de referencias y casos; **glow** en la tarjeta de fee.

## 2026-06-14 — Rebuild «Innovation Hub» (modelo fee fijo 140 k€)

Reescritura completa de contenido y reestructuración narrativa a partir de la
**Memoria Técnico-Económica** (única fuente de verdad). Stack y paleta sin cambios
(React + Vite + Tailwind + Recharts; azul corporativo osigc.com `#0D4D8C`).

### Marca y posicionamiento
- Renombrado **«Boadilla Tech Incubator» → «Boadilla Tech Innovation Hub»** (hub
  generalista tecnológico; fintech pasa a ser *vertical*, no especialización).
- Nuevo tagline: «La infraestructura que convierte el talento de Boadilla en
  empresas, empleo e inversión.»
- Logo, footer, nav, portada del dosier y modo presentación actualizados.

### Modelo económico (cambio de fondo)
- **Fee municipal fijo de 140.000 €/año × 3 años (420.000 €)** y **2,06 €/habitante**
  (sobre 67.964 hab.). Sustituye al modelo anterior (cuota 120.000 €, ~1,8 €/hab y
  escenarios 80/120/180/250 k€).
- Contrato de servicios con fee de gestión (fijo + variable por KPIs); **el operador
  no toma equity**. Equity relegado a nota de «evolución opcional futura» (Ley 22/2014).
- Eliminado el comparador de escenarios, la calculadora por tramos y el comparador
  «vivero propio vs BTI» (componentes obsoletos del modelo anterior).

### Estructura nueva (one-page + dashboard)
Hero · Tesis · Por qué Boadilla (+ tabla de posición municipal comparada) ·
**El coste de no actuar** (fuga de talento, caso 22@ Barcelona, talento internacional
residente) · Qué es BTI · Cómo funciona · Benchmark (CIEM, Las Rozas Innova, Innpar,
La Nave, BlueChem, Promálaga + lecturas críticas) · **Modelo de financiación: dos
bolsillos** (doble columna para Intervención) · KPIs y retorno (interactivo Año 1/2/3) ·
Gobernanza · Inversión (2,06 €/hab + cautela de fraccionamiento) · FAQ institucional ·
**Fuentes y notas metodológicas** (caveats + fuentes primarias) · Cierre.

### Datos y honestidad
- Todas las cifras derivadas exclusivamente de la memoria; cada bloque de contexto
  lleva su fuente.
- KPIs etiquetados como **«objetivos de impacto evaluables, no garantías»**; metas del
  Año 3 moderadas (18/50/2,5 M€) para reflejar el fee plano.
- Caveats preservados (no beneficiario FEDER directo, informe jurídico de
  fraccionamiento, IVA, variabilidad de cifras de fuga de talento, etc.).

### Visualizaciones
- KPIs Año 1/2/3 con selector y barras agrupadas.
- Apalancamiento: inversión movilizada (Bolsillo B) vs cofinanciación al Ayuntamiento
  (Bolsillo A), en M€.
- «Dos bolsillos» como bloque de doble columna.
- Dashboard demo `/dashboard` realineado: coste 2,06 €/hab, fee constante 140 k€,
  cofinanciación 100/400/800 k€, KPIs 6/12/18 · 15/30/50 · 2/5/9.

### SEO / técnico
- `<title>`, meta description, Open Graph, Twitter Card y **JSON-LD `GovernmentService`**.
- PDF del dosier regenerado (32 págs, A4) desde `/dosier`; verificador actualizado a
  las cifras nuevas (140.000 €).

### Despliegue
- Publicado en **staging `beta.bti.osigc.cloud`** (DNS + vhost + SSL nuevos, `noindex`).
- Producción `bti.osigc.cloud` **sin tocar** hasta validación del owner.
