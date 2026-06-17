# BTI · Boadilla Tech Innovation Hub — web

Dosier interactivo municipal. React + Vite + Tailwind + Recharts.
Identidad heredada de OSI Global Consulting (ver `DESIGN_TOKENS.md`).

## Rutas
- `/` — propuesta one-page (13 secciones, gráficas interactivas, comparador de escenarios).
- `/dashboard` — cuadro de mando municipal **demo funcional** (selector de periodo, datos en `src/data/dashboard-data.json`).
- `/dosier` — versión print-optimized, fuente del PDF.

## Comandos
```bash
npm install
npm run dev            # desarrollo (http://localhost:5173)
npm run build          # build de producción → dist/
npm run dossier        # genera dist/BTI_Dosier_Municipal.pdf desde /dosier (Playwright)
npm run build:full     # build + PDF en un paso  ← usar para deploy
npm run preview        # sirve dist/ en 127.0.0.1:4173
```

## Contenido
Toda la copia y las cifras viven en `src/data/content.js` (única fuente de verdad).
Los datos del dashboard demo en `src/data/dashboard-data.json` (editable sin tocar componentes).

## Despliegue

**Staging primero** → `beta.bti.osigc.cloud` (vhost propio, SSL, `noindex`):
```bash
npm run build:full && cp -r dist/* /home/user/web/beta.bti.osigc.cloud/public_html/
```
Promoción a producción **solo tras validación**.

### Producción (bti.osigc.cloud)
1. `npm run build:full`
2. Copiar `dist/*` al webroot del vhost: `/home/user/web/bti.osigc.cloud/public_html/`
3. Nginx ya configurado (SPA fallback → `index.html`, SSL Let's Encrypt).

El PDF se regenera en cada `build:full`, de modo que cualquier cambio de contenido
en la web actualiza automáticamente el dosier descargable.

## Tokens de marca
Heredados de `/root/osi-website` (osigc.com): paleta `brand` (azul `#0D4D8C`),
fuentes Inter + Plus Jakarta Sans, sub-paleta de datos consistente. Ver `DESIGN_TOKENS.md`.
