#!/usr/bin/env bash
# Asserts del dosier PDF (Fase 0.5). El build falla si el PDF degenera.
set -euo pipefail
PDF="dist/BTI_Dosier_Municipal.pdf"
[ -f "$PDF" ] || { echo "FAIL: no existe $PDF"; exit 1; }

INFO=$(pdfinfo "$PDF")
# A4 (poppler anota "(A4)"; el valor real es 595.92 x 842.88 pts)
echo "$INFO" | grep "Page size" | grep -q "A4" || { echo "FAIL: no es A4"; echo "$INFO" | grep 'Page size'; exit 1; }

TXT=$(pdftotext "$PDF" - 2>/dev/null)
grep -q "Documento confidencial" <<<"$TXT" || { echo "FAIL: capa de texto rota (sin 'Documento confidencial')"; exit 1; }
grep -q "laicnedifnoc" <<<"$TXT" && { echo "FAIL: texto invertido"; exit 1; } || true
grep -q "140.000" <<<"$TXT" || { echo "FAIL: cifras no copiables"; exit 1; }
grep -qi "infraestructura municipal" <<<"$TXT" || { echo "FAIL: epígrafe partido por letter-spacing (capa de texto sucia)"; exit 1; }

# Peso < 8 MB
BYTES=$(stat -c%s "$PDF")
[ "$BYTES" -lt 8388608 ] || { echo "FAIL: PDF > 8 MB ($BYTES bytes)"; exit 1; }

PAGES=$(echo "$INFO" | awk '/Pages:/{print $2}')
echo "✓ Dosier OK · A4 · capa de texto íntegra · $PAGES págs · $((BYTES/1024)) KB"
