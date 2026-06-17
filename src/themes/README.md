# themes/ — arquitectura multi-theme (esqueleto)

Las dos variantes **coexisten** en dominios distintos:

| theme | dominio | fuente | estrategia deploy |
|-------|---------|--------|-------------------|
| `incubator` | bti.osigc.cloud (PROD) | ❌ sin fuente (solo artefacto) | restaurar tarball |
| `innovation-hub` | beta.bti.osigc.cloud | ✅ este repo | compilar |

## Estado actual (esqueleto, NO cableado)
Se han creado `incubator/` e `innovation-hub/` con `colors.ts`. Aún **no** se
importan desde los componentes: el build sigue saliendo de `src/data/content.js`
para no romper beta. El cableado real (selección por `VITE_THEME`, contenido en
`content.json`) es el siguiente paso (Horizonte 2/3).

## Modelo objetivo
```
src/themes/<theme>/{content.json, colors.ts, images/}
src/theme.ts        → resuelve VITE_THEME (default innovation-hub)
componentes          → reciben props del content del theme activo
```
Build:  `VITE_THEME=innovation-hub vite build`
Deploy: `ops/deploy.sh innovation-hub`  (guarda .theme impide pisar el otro dominio)

## Por qué no se puede "build:incubator" hoy
Incubator no tiene fuente en el servidor (solo el artefacto compilado en
`ops/prod-artifacts/`). Para convertirlo en theme real hay que reconstruir su
contenido como `incubator/content.json` a partir del artefacto. Mientras tanto,
Incubator se gestiona vía artefacto (`ops/deploy.sh incubator`) y parches de copy
(`ops/patch/`).
