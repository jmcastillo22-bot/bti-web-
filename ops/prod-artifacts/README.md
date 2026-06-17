# Artefactos de producción (puntos de retorno)

Builds compilados de variantes cuyo **fuente no está versionado** o se quiere
preservar como punto de retorno seguro.

## incubator-prod-20260617.tar.gz
Estado EXACTO de `bti.osigc.cloud` (variante **Incubator**) verificado en producción
el 2026-06-17 (bundle `index-D3Roq4jn.js`). Es la única copia conocida de esta
variante (su fuente NO está en el servidor). Integridad: ver `.sha256`.
Tag git asociado: `prod-incubator-2026-06-17`.

### Restaurar a producción
```bash
TARGET=/home/user/web/bti.osigc.cloud/public_html
# backup del estado actual antes de restaurar:
rsync -a "$TARGET/" /opt/osigc/backups/bti_prod_preRestore_$(date +%Y%m%d_%H%M%S)/
tmp=$(mktemp -d)
tar -xzf ops/prod-artifacts/incubator-prod-20260617.tar.gz -C "$tmp"
rsync -a --delete "$tmp/" "$TARGET/"
chown -R user:user "$TARGET"
```
Copia inmutable equivalente (sin git): `/opt/osigc/backups/bti_prod_incubator_SAFEPOINT_20260617/`
