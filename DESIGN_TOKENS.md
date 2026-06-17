# DESIGN_TOKENS — BTI Boadilla Tech Incubator

Tokens **heredados** del sistema de diseño de OSI Global Consulting
(`/root/osi-website` → osigc.com). Esta web es un producto de la misma casa.
La paleta y tipografía de osigc.com **mandan** sobre cualquier otra sugerencia.

## Paleta de marca (azul OSI) — heredada `tailwind.config.js` de osigc.com

| Token | Hex | Uso |
|---|---|---|
| `brand-600` | `#0D4D8C` | **Primario.** CTAs, titulares de acento, foco |
| `brand-700` | `#0A3D70` | Fondos oscuros, hovers |
| `brand-800` | `#072D54` | Hero, secciones oscuras |
| `brand-900` | `#041D38` | Fondo navy profundo |
| `brand-950` | `#020E1C` | Sombra/degradado más oscuro |
| `brand-500` / `accent-500` | `#4B75C4` | Azul medio, gradientes |
| `accent-400` / `brand-300` | `#80A3E5` | Azul claro, detalles |
| `canvas` | `#F7F9FC` | Fondo de página (claro) |
| `ink` | `#212121` | Texto principal |

Gradiente de marca (de osigc.com): `linear-gradient(135deg, #4B75C4, #0D4D8C)`.

## Tipografía — heredada (Google Fonts, igual que osigc.com)

- **Display / titulares:** `Plus Jakarta Sans` (600/700/800).
- **Cuerpo:** `Inter` (400/500/600/700).
- Fallback: `Arial, "Helvetica Neue", Helvetica, sans-serif` (el sistema OSI lo usa como red de seguridad).

> Nota: el `tailwind.config` de osigc.com declara `sans: Arial` aunque carga Inter+Jakarta.
> En BTI activamos Inter/Jakarta como fuentes primarias (siguen cargándose en osigc.com) y
> mantenemos Arial como fallback, para mejorar la jerarquía del dosier sin romper coherencia.

## Sub-paleta de datos (consistencia total en gráficas)

Mismo color = mismo concepto en TODA la web (home + `/dashboard` + `/dosier`):

| Concepto | Token | Hex |
|---|---|---|
| Contrato municipal | `data.municipal` | `#0D4D8C` |
| Patrocinio corporativo | `data.patrocinio` | `#4B75C4` |
| Ayudas públicas / UE | `data.ayudas` | `#80A3E5` |
| Empleo | `data.empleo` | `#0E9F8E` |
| Inversión | `data.inversion` | `#E0A52E` |
| Propiedad intelectual | `data.ip` | `#7C5CBF` |

Todos verificados con contraste suficiente sobre fondo claro `#F7F9FC` y entre sí.

## Otros tokens

- Radios: tarjetas `rounded-2xl` (16px); chips `rounded-full`.
- Sombras: `shadow-card` (reposo), `shadow-cardhover` (hover).
- Animaciones: `fade-in`, `slide-up`, `float`; **todas** se desactivan con `prefers-reduced-motion`.
- Breakpoints: xs 480 · sm 640 · md 768 · lg 1024 · xl 1280.

## Co-branding

Footer y portada del dosier: **"BTI · Boadilla Tech Incubator — un proyecto de OSI Global Consulting"**.
Marca del proyecto: monograma BTI (anillo + barras ascendentes); versión clara para fondos oscuros.
