# Fonctions communes aux scripts de deploy/ (sourcé, pas exécuté).
set -euo pipefail

DEPLOY_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$DEPLOY_DIR/.." && pwd)"
ENV_FILE="$DEPLOY_DIR/.env"
COMPOSE_FILE="$DEPLOY_DIR/docker-compose.prod.yml"
IMAGE="velekya-app"

say()  { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m[!] %s\033[0m\n' "$*" >&2; }
die()  { printf '\033[1;31m[x] %s\033[0m\n' "$*" >&2; exit 1; }

require_root() {
  [ "$(id -u)" -eq 0 ] || die "À lancer avec sudo : sudo $0 $*"
}

# Lit une variable de deploy/.env sans exécuter le fichier.
env_get() {
  local line
  line="$(grep -E "^$1=" "$ENV_FILE" | tail -n1 || true)"
  line="${line#*=}"
  line="${line%\"}"; line="${line#\"}"
  printf '%s' "$line"
}

# Remplace (ou ajoute) VAR=valeur dans deploy/.env.
env_set() {
  local key="$1" value="$2" tmp
  tmp="$(mktemp)"
  if grep -qE "^$key=" "$ENV_FILE"; then
    awk -v k="$key" -v v="$value" 'BEGIN{FS=OFS="="} $1==k {print k"="v; next} {print}' "$ENV_FILE" > "$tmp"
  else
    cat "$ENV_FILE" > "$tmp"; printf '%s=%s\n' "$key" "$value" >> "$tmp"
  fi
  cat "$tmp" > "$ENV_FILE"; rm -f "$tmp"
}

dc() {
  docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" "$@"
}

# Construit l'image ; l'ancienne est gardée sous le tag :previous (retour arrière).
build_image() {
  say "Construction de l'image (10 à 20 min la première fois)"
  if docker image inspect "$IMAGE:latest" >/dev/null 2>&1; then
    docker tag "$IMAGE:latest" "$IMAGE:previous"
  fi
  DOCKER_BUILDKIT=1 docker build \
    -f "$DEPLOY_DIR/Dockerfile" \
    --build-arg "NEXT_PUBLIC_API_URL=$(env_get NEXT_PUBLIC_API_URL)" \
    --build-arg "NEXT_PUBLIC_SITE_URL=$(env_get NEXT_PUBLIC_SITE_URL)" \
    -t "$IMAGE:latest" \
    "$REPO_DIR"
}

wait_healthy() {
  local svc="$1" tries=40 status
  while [ $tries -gt 0 ]; do
    status="$(docker inspect -f '{{.State.Health.Status}}' "$(dc ps -q "$svc")" 2>/dev/null || echo starting)"
    [ "$status" = "healthy" ] && return 0
    sleep 5; tries=$((tries - 1))
  done
  return 1
}

check_running() {
  say "Vérification"
  wait_healthy api || { dc logs --tail 80 api; die "L'API ne répond pas (logs ci-dessus)."; }
  wait_healthy web || { dc logs --tail 80 web; die "Le site ne répond pas (logs ci-dessus)."; }
  echo "API et site en bonne santé."
  echo "  https://$(env_get SITE_DOMAIN)"
  echo "  https://$(env_get API_DOMAIN)/api/v1/health"
}
