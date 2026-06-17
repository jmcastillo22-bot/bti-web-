#!/usr/bin/env bash
# deploy.sh — despliegue multi-theme con guarda anti-sobrescritura.
#
# Las DOS variantes coexisten en dominios distintos:
#   incubator      → bti.osigc.cloud        (PROD; sin fuente → se despliega el ARTEFACTO)
#   innovation-hub → beta.bti.osigc.cloud   (fuente = este repo → se COMPILA)
#
# Protecciones:
#  1) El mapeo theme→destino está FIJADO aquí: no puedes apuntar un theme al
#     dominio del otro por error (el accidente que ocurrió fue un rsync manual).
#  2) Guarda .theme: si el destino ya sirve OTRO theme, ABORTA salvo --force.
#  3) Backup timestamped del destino ANTES de tocar nada.
#  4) Auto-stamp del .theme tras desplegar (defensa en profundidad).
#
# Uso:
#   ops/deploy.sh <incubator|innovation-hub> [--force] [--no-build] [--dry]
set -euo pipefail
cd "$(dirname "$0")/.."   # raíz del repo
REPO="$(pwd)"

THEME="${1:-}"; shift || true
FORCE=""; NOBUILD=""; DRY=""
for a in "$@"; do case "$a" in
  --force) FORCE=1;; --no-build) NOBUILD=1;; --dry) DRY=1;;
  *) echo "✗ flag desconocido: $a"; exit 1;;
esac; done

# ── registro theme → destino + estrategia ─────────────────────────────────────
case "$THEME" in
  incubator)
    TARGET=/home/user/web/bti.osigc.cloud/public_html
    STRATEGY=artifact
    ARTIFACT="$REPO/ops/prod-artifacts/incubator-prod-20260617.tar.gz"
    ;;
  innovation-hub)
    TARGET=/home/user/web/beta.bti.osigc.cloud/public_html
    STRATEGY=build
    ;;
  *) echo "✗ theme inválido. Usa: incubator | innovation-hub"; exit 1;;
esac
[ -d "$TARGET" ] || { echo "✗ destino no existe: $TARGET"; exit 1; }

echo "· theme=$THEME  destino=$TARGET  estrategia=$STRATEGY"

# ── 1) guarda .theme ──────────────────────────────────────────────────────────
CURRENT="$(cat "$TARGET/.theme" 2>/dev/null || echo desconocido)"
if [ "$CURRENT" != "$THEME" ] && [ -z "$FORCE" ]; then
  echo "✗ ABORTADO: '$TARGET' sirve theme='$CURRENT', intentas publicar '$THEME'."
  echo "  Si de verdad quieres sobrescribirlo, repite con --force."
  exit 2
fi

# ── 2) preparar SRC según estrategia ──────────────────────────────────────────
CLEAN=""
if [ "$STRATEGY" = build ]; then
  if [ -z "$NOBUILD" ]; then
    echo "· compilando (npm run build:full)…"
    [ -n "$DRY" ] || npm run build:full
  fi
  SRC="$REPO/dist"
else  # artifact
  [ -f "$ARTIFACT" ] || { echo "✗ artefacto no encontrado: $ARTIFACT"; exit 1; }
  SRC="$(mktemp -d)"; CLEAN="$SRC"
  echo "· extrayendo artefacto $(basename "$ARTIFACT")…"
  [ -n "$DRY" ] || tar -xzf "$ARTIFACT" -C "$SRC"
fi
[ -n "$DRY" ] && { echo "(dry-run: SRC=$SRC, no se despliega)"; [ -n "$CLEAN" ] && rm -rf "$CLEAN"; exit 0; }
[ -d "$SRC" ] && [ -n "$(ls -A "$SRC" 2>/dev/null)" ] || { echo "✗ SRC vacío: $SRC"; exit 1; }

# ── 3) backup del destino ANTES de tocar ──────────────────────────────────────
STAMP="/opt/osigc/backups/bti_prod_${THEME}_$(date +%Y%m%d_%H%M%S)"
rsync -a "$TARGET/" "$STAMP/"
echo "· backup destino: $STAMP"

# ── 4) deploy (preserva .theme y backups locales) ─────────────────────────────
rsync -a --delete --exclude '.theme' --exclude 'index.html.bak.*' "$SRC/" "$TARGET/"
echo "$THEME" > "$TARGET/.theme"
chown -R user:user "$TARGET"
[ -n "$CLEAN" ] && rm -rf "$CLEAN"

echo "✓ '$THEME' desplegado en $TARGET"
echo "  rollback:  rsync -a --delete '$STAMP/' '$TARGET/' && chown -R user:user '$TARGET'"
