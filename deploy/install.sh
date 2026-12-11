#!/usr/bin/env bash
# Installation de Velekya sur un serveur Ubuntu neuf (22.04 / 24.04, x86 ou ARM).
#
#   sudo ./deploy/install.sh
#
# 1er passage : installe Docker, prépare le système, crée deploy/.env (secrets
#               générés) puis s'arrête pour que vous complétiez ce fichier.
# 2e passage  : vérifie deploy/.env, télécharge l'image, démarre, crée le compte admin et
#               le catalogue, programme la sauvegarde quotidienne.
# Relançable sans risque. Guide complet : deploy/README.md.
source "$(dirname "$0")/lib.sh"
require_root "$@"

# --- Système -----------------------------------------------------------------
say "Paquets système"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq ca-certificates curl git openssl cron dnsutils >/dev/null

if ! command -v docker >/dev/null 2>&1; then
  say "Installation de Docker (dépôt officiel)"
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker >/dev/null
docker compose version >/dev/null || die "Le plugin docker compose est absent."

# Petites machines : marge pour n8n, et pour le build si IMAGE_SOURCE=build.
mem_mb=$(awk '/MemTotal/ {print int($2/1024)}' /proc/meminfo)
if [ "$mem_mb" -lt 6000 ] && ! swapon --show | grep -q /swapfile; then
  say "Mémoire ${mem_mb} Mo : ajout de 4 Go de swap"
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# Pare-feu : ufw s'il est actif ; certaines images (Oracle Cloud) bloquent tout sauf SSH dans iptables.
say "Pare-feu : ouverture de 80 et 443"
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; ufw allow 443/udp >/dev/null
fi
if iptables -S INPUT 2>/dev/null | grep -q -- "-j REJECT"; then
  for p in "80 tcp" "443 tcp" "443 udp"; do
    set -- $p
    if ! iptables -C INPUT -p "$2" -m state --state NEW --dport "$1" -j ACCEPT 2>/dev/null; then
      # Juste avant la première règle REJECT.
      pos="$(iptables -L INPUT --line-numbers -n | awk '$2=="REJECT" {print $1; exit}')"
      iptables -I INPUT "${pos:-1}" -p "$2" -m state --state NEW --dport "$1" -j ACCEPT
    fi
  done
  if command -v netfilter-persistent >/dev/null 2>&1; then netfilter-persistent save >/dev/null 2>&1 || true; fi
fi

# --- Configuration -------------------------------------------------------------
if [ ! -f "$ENV_FILE" ]; then
  say "Création de deploy/.env"
  cp "$DEPLOY_DIR/env.example" "$ENV_FILE"
  chmod 600 "$ENV_FILE"

  read -r -p "Domaine du site [velekya.fr] : " site; site="${site:-velekya.fr}"
  read -r -p "Domaine de l'API [api.$site] : " api;  api="${api:-api.$site}"
  env_set SITE_DOMAIN "$site"
  env_set API_DOMAIN "$api"
  env_set NEXT_PUBLIC_SITE_URL "https://$site"
  env_set NEXT_PUBLIC_API_URL "https://$api"
  env_set API_URL "https://$api"
  env_set WEB_ORIGIN "https://$site"
  env_set BILLING_MANAGE_URL "https://$site/mon-equipe/compte"
  env_set TWILIO_WEBHOOK_BASE_URL "https://$api"
  env_set INBOUND_EMAIL_DOMAIN "in.$site"
  env_set MAIL_FROM "\"Velekya <bonjour@$site>\""

  env_set POSTGRES_PASSWORD "$(openssl rand -hex 24)"
  env_set SESSION_SECRET "$(openssl rand -hex 32)"
  env_set CHANNEL_SECRET_KEY "$(openssl rand -base64 32)"
  env_set N8N_TOKEN "$(openssl rand -hex 24)"
  env_set BREVO_INBOUND_TOKEN "$(openssl rand -hex 24)"
  env_set META_VERIFY_TOKEN "$(openssl rand -hex 24)"
  env_set N8N_ENCRYPTION_KEY "$(openssl rand -hex 24)"

  cat <<EOF

deploy/.env est créé, secrets générés.
  1. Complétez-le :  nano $ENV_FILE
     (ACME_EMAIL, SEED_STAFF_EMAIL, SMTP_USER, SMTP_PASS, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET)
  2. COPIEZ CE FICHIER EN LIEU SÛR (gestionnaire de mots de passe) : sans
     CHANNEL_SECRET_KEY et POSTGRES_PASSWORD, une sauvegarde est inutilisable.
  3. Relancez :  sudo $0
EOF
  exit 0
fi

say "Vérification de deploy/.env"
missing=()
for k in SITE_DOMAIN API_DOMAIN ACME_EMAIL SEED_STAFF_EMAIL SMTP_HOST SMTP_USER SMTP_PASS \
         POSTGRES_PASSWORD SESSION_SECRET CHANNEL_SECRET_KEY; do
  v="$(env_get "$k")"
  if [ -z "$v" ] || [ "$v" = "__GENERE__" ]; then missing+=("$k"); fi
done
if [ "$(env_get PAYMENT_PROVIDER)" = "stripe" ]; then
  for k in STRIPE_SECRET_KEY STRIPE_WEBHOOK_SECRET; do [ -n "$(env_get "$k")" ] || missing+=("$k"); done
else
  warn "PAYMENT_PROVIDER n'est pas « stripe » : n'importe qui pourrait régler une facture sans payer."
fi
[ ${#missing[@]} -eq 0 ] || die "À renseigner dans $ENV_FILE : ${missing[*]}"
chmod 600 "$ENV_FILE"

say "DNS"
public_ip="$(curl -4 -fsS --max-time 5 https://api.ipify.org || true)"
target="${public_ip:-cette machine}"
for d in "$(env_get SITE_DOMAIN)" "www.$(env_get SITE_DOMAIN)" "$(env_get API_DOMAIN)"; do
  resolved="$(dig +short A "$d" | tail -n1)"
  if [ -z "$resolved" ]; then
    warn "$d ne pointe nulle part : créez un enregistrement A vers $target."
  elif [ -n "$public_ip" ] && [ "$resolved" != "$public_ip" ]; then
    warn "$d pointe vers $resolved, ce serveur est $public_ip."
  else
    echo "$d -> $resolved"
  fi
done

# --- Démarrage ---------------------------------------------------------------
fetch_image
say "Démarrage (base, Redis, migrations, API, site, HTTPS)"
dc up -d --remove-orphans
check_running

# --- Données de départ (une seule fois) ---------------------------------------
if [ ! -f "$DEPLOY_DIR/.seeded" ]; then
  say "Compte admin, catalogue des 6 métiers, barème, réponses d'aide"
  dc run --rm -e SEED_MODE=production migrate \
    pnpm --filter @velekya/api exec prisma db seed
  date -Iseconds > "$DEPLOY_DIR/.seeded"
fi

# --- Sauvegarde quotidienne ----------------------------------------------------
say "Sauvegarde quotidienne de la base (02:30)"
mkdir -p "$DEPLOY_DIR/backups" && chmod 700 "$DEPLOY_DIR/backups"
cat > /etc/cron.d/velekya-backup <<EOF
SHELL=/bin/bash
30 2 * * * root bash $DEPLOY_DIR/backup.sh >> /var/log/velekya-backup.log 2>&1
EOF
chmod 644 /etc/cron.d/velekya-backup

cat <<EOF

Velekya est en ligne : https://$(env_get SITE_DOMAIN)
Back-office : https://$(env_get SITE_DOMAIN)/admin (connexion avec $(env_get SEED_STAFF_EMAIL))
Mise à jour : sudo $DEPLOY_DIR/update.sh
EOF
