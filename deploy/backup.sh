#!/usr/bin/env bash
# Sauvegarde de la base (format pg_dump « custom », compressé).
# Lancé chaque nuit à 02:30 par cron (install.sh) et avant chaque mise à jour.
#
#   sudo ./deploy/backup.sh
#
# Fichiers : deploy/backups/velekya-AAAA-MM-JJ-HHMM.dump, gardés BACKUP_KEEP_DAYS
# jours. Copie hors du serveur (fortement conseillé) : si BACKUP_RCLONE_REMOTE
# est renseigné dans deploy/.env (ex. « oci:velekya-backups »), le fichier y est
# aussi envoyé avec rclone. Voir README.md, « Sauvegardes ».
source "$(dirname "$0")/lib.sh"
require_root "$@"

dir="$DEPLOY_DIR/backups"
mkdir -p "$dir" && chmod 700 "$dir"
file="$dir/velekya-$(date +%Y-%m-%d-%H%M).dump"

dc exec -T postgres pg_dump -U velekya -d velekya -Fc > "$file.part"
mv "$file.part" "$file"
chmod 600 "$file"
echo "$(date -Iseconds) sauvegarde $(basename "$file") ($(du -h "$file" | cut -f1))"

keep="$(env_get BACKUP_KEEP_DAYS)"
find "$dir" -name 'velekya-*.dump' -mtime +"${keep:-14}" -delete

remote="$(env_get BACKUP_RCLONE_REMOTE)"
if [ -n "$remote" ]; then
  command -v rclone >/dev/null 2>&1 || die "BACKUP_RCLONE_REMOTE renseigné mais rclone absent (apt install rclone)."
  rclone copy "$file" "$remote" && echo "copiée vers $remote"
fi
