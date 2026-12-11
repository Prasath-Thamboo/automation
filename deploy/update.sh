#!/usr/bin/env bash
# Met en ligne la dernière version de la branche main.
#
#   sudo ./deploy/update.sh              récupère, sauvegarde, télécharge l'image, migre, redémarre
#   sudo ./deploy/update.sh --rollback   revient à l'image précédente (code seulement)
#
# Le retour arrière ne défait pas les migrations de base : si la version
# fautive en a appliqué une, restaurer la sauvegarde prise juste avant
# (restore.sh) — voir README.md, « Revenir en arrière ».
source "$(dirname "$0")/lib.sh"
require_root "$@"
[ -f "$ENV_FILE" ] || die "deploy/.env absent : lancez d'abord install.sh."

if [ "${1:-}" = "--rollback" ]; then
  docker image inspect "$IMAGE:previous" >/dev/null 2>&1 || die "Aucune image précédente."
  say "Retour à l'image précédente"
  docker tag "$IMAGE:previous" "$IMAGE:latest"
  dc up -d --force-recreate api web
  check_running
  exit 0
fi

say "Récupération du code"
git -c safe.directory="$REPO_DIR" -C "$REPO_DIR" pull --ff-only
git -c safe.directory="$REPO_DIR" -C "$REPO_DIR" log --oneline -1

say "Sauvegarde avant mise à jour"
bash "$DEPLOY_DIR/backup.sh"

fetch_image

say "Migrations"
dc run --rm migrate

say "Redémarrage"
dc up -d --remove-orphans
check_running

# Images sans nom (anciennes :previous) et cache de build : le disque est petit.
docker image prune -f >/dev/null
docker builder prune -f --filter until=168h >/dev/null 2>&1 || true
