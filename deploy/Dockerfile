# syntax=docker/dockerfile:1.7
#
# Image de production unique (API + web). Construite par GitHub Actions
# (.github/workflows/image.yml) et téléchargée par le serveur ; ou construite
# sur le serveur si IMAGE_SOURCE=build dans deploy/.env. Les adresses publiques
# (NEXT_PUBLIC_*) sont figées dans le code du site au moment du build.
#
# Contexte = racine du dépôt :  docker build -f deploy/Dockerfile .
# Marche en amd64 comme en arm64 : le moteur Prisma est généré pour
# l'architecture de la machine qui construit.

FROM node:22-bookworm-slim AS app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates tini \
  && rm -rf /var/lib/apt/lists/* \
  && npm install -g pnpm@11.9.0

ENV CI=true \
    NEXT_TELEMETRY_DISABLED=1 \
    TURBO_TELEMETRY_DISABLED=1 \
    TZ=Europe/Paris

WORKDIR /app
COPY . .

# Seulement l'API, le site et leurs paquets (pas l'app mobile ni les e2e).
RUN --mount=type=cache,id=velekya-pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile \
      --filter "@velekya/api..." \
      --filter "@velekya/web..."

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_SITE_URL
RUN test -n "$NEXT_PUBLIC_API_URL" && test -n "$NEXT_PUBLIC_SITE_URL" \
  || (echo "NEXT_PUBLIC_API_URL et NEXT_PUBLIC_SITE_URL sont obligatoires (deploy/.env)" && exit 1)
# Relues par deploy/lib.sh pour refuser une image construite pour d'autres domaines.
LABEL fr.velekya.site-url=$NEXT_PUBLIC_SITE_URL       fr.velekya.api-url=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NODE_ENV=production

RUN pnpm exec turbo run build --filter=@velekya/api --filter=@velekya/web

ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "apps/api/dist/main.js"]
