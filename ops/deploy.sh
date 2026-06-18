#!/usr/bin/env bash
# deploy.sh — despliegue multi-theme con guarda anti-sobrescritura.
#
# Comandos (cada uno fija destino + variante servida):
#   innovation-hub → beta.bti.osigc.cloud   COMPILA esta fuente → BETA (staging)
#   promote        → bti.osigc.cloud         COMPILA esta fuente → PRODUCCIÓN (= innovation-hub)
#   incubator      → bti.osigc.cloud         restaura el ARTEFACTO Incubator (rollback; sin fuente)
#
# Flujo recomendado: `innovation-hub` (verificar en beta) → `promote` (a producción).
#
# Protecciones:
#  1) El mapeo comando→destino está FIJADO aquí: no puedes apuntar al dominio
#     equivocado por error (el accidente que ocurrió fue un rsync manual).
#  2) Guarda .theme: compara la VARIANTE que ya sirve el destino; si difiere, ABORTA salvo --force.
#  3) Backup timestamped del destino ANTES de tocar nada.
#  4) Auto-stamp del .theme (variante) tras desplegar (defensa en profundidad).
#
# Uso:
#   ops/deploy.sh <innovation-hub|promote|incubator> [--force] [--no-build] [--dry]
set -euo pipefail
cd "$(dirname "$0")/.."   # raíz del repo
REPO="$(pwd)"

THEME="${1:-}"; shift || true
FORCE=""; NOBUILD=""; DRY=""
for a in "$@"; do case "$a" in
  --force) FORCE=1;; --no-build) NOBUILD=1;; --dry) DRY=1;;
  *) echo "✗ flag desconocido: $a"; exit 1;;
esac; done

# ── registro comando → destino + estrategia + variante servida ────────────────
# VARIANT = lo que se escribe en .theme y contra lo que compara el guard (puede
# diferir del comando: `promote` sirve la variante innovation-hub en producción).
PROD=0
case "$THEME" in
  incubator)
    TARGET=/home/user/web/bti.osigc.cloud/public_html
    STRATEGY=artifact
    ARTIFACT="$REPO/ops/prod-artifacts/incubator-prod-20260617.tar.gz"
    VARIANT=incubator
    PROD=1
    ;;
  innovation-hub)
    TARGET=/home/user/web/beta.bti.osigc.cloud/public_html
    STRATEGY=build
    VARIANT=innovation-hub
    ;;
  promote)
    TARGET=/home/user/web/bti.osigc.cloud/public_html
    STRATEGY=build
    VARIANT=innovation-hub
    PROD=1
    ;;
  *) echo "✗ comando inválido. Usa: innovation-hub | promote | incubator"; exit 1;;
esac
[ -d "$TARGET" ] || { echo "✗ destino no existe: $TARGET"; exit 1; }

[ "$PROD" = 1 ] && echo "⚠  DESTINO = PRODUCCIÓN (bti.osigc.cloud)"
echo "· comando=$THEME  variante=$VARIANT  destino=$TARGET  estrategia=$STRATEGY"

# ── 1) guarda .theme (compara la VARIANTE servida) ────────────────────────────
CURRENT="$(cat "$TARGET/.theme" 2>/dev/null || echo desconocido)"
if [ "$CURRENT" != "$VARIANT" ] && [ -z "$FORCE" ]; then
  echo "✗ ABORTADO: '$TARGET' sirve variante='$CURRENT', intentas publicar '$VARIANT'."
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
echo "$VARIANT" > "$TARGET/.theme"
chown -R user:user "$TARGET"
[ -n "$CLEAN" ] && rm -rf "$CLEAN"

echo "✓ '$THEME' (variante '$VARIANT') desplegado en $TARGET"
echo "  rollback:  rsync -a --delete '$STAMP/' '$TARGET/' && chown -R user:user '$TARGET'"
[ "$THEME" = promote ] && echo "  revertir a Incubator:  ops/deploy.sh incubator --force"
