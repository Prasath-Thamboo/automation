#!/usr/bin/env bash
# Restaure une sauvegarde de la base — REMPLACE toutes les données actuelles.
#
#   sudo ./deploy/restore.sh deploy/backups/velekya-2026-12-02-0230.dump
#
# Sert aussi à déménager : sauvegarde sur l'ancien serveur, install.sh sur le
# nouveau avec le MÊME deploy/.env (CHANNEL_SECRET_KEY !), puis ce script.
source "$(dirname "$0")/lib.sh"
require_root "$@"

file="${1:-}"
[ -f "$file" ] || die "Usage : sudo $0 <fichier.dump>"

read -r -p "Toutes les données actuelles seront remplacées par $(basename "$file"). Taper RESTAURER pour continuer : " ok
[ "$ok" = "RESTAURER" ] || die "Annulé."

say "Arrêt de l'API et du site"
dc stop api web

say "Restauration"
dc up -d postgres
wait_healthy postgres || die "La base ne démarre pas."
dc exec -T postgres pg_restore -U velekya -d velekya --clean --if-exists --no-owner < "$file"

say "Migrations (si la sauvegarde est plus ancienne que le code)"
dc run --rm migrate

dc up -d
check_running
