# syntax=docker/dockerfile:1
# ─────────────────────────────────────────────────────────────────────────────
# Inaka Moments — imagen de producción (Nuxt 4 / Nitro node-server)
# Multi-stage: deps → builder → runner. Imagen final mínima: solo .output.
# Build:  docker build -f docker/Dockerfile -t inaka-moments .
# ─────────────────────────────────────────────────────────────────────────────

# ---- Base ----
FROM node:22-alpine AS base
WORKDIR /app
ENV NODE_ENV=production

# ---- Dependencies (con caché de npm entre builds) ----
FROM base AS deps
ENV NODE_ENV=development
COPY package.json package-lock.json ./
# --ignore-scripts: evita el postinstall (nuxt prepare) sin el código fuente;
# nuxt build ya hace su propio prepare en la etapa builder.
RUN --mount=type=cache,target=/root/.npm \
    npm ci --ignore-scripts

# ---- Builder ----
FROM deps AS builder
COPY . .
# El módulo de Sentry se registra al compilar: el DSN (que es público) tiene que
# llegar aquí como build arg. Solo en runtime no activaba nada.
ARG NUXT_PUBLIC_SENTRY_DSN=""
ENV NUXT_PUBLIC_SENTRY_DSN=$NUXT_PUBLIC_SENTRY_DSN
RUN npm run build

# ---- Runner (imagen final) ----
FROM base AS runner

# Parches de Alpine que la imagen base aún no trae, y fuera los gestores de
# paquetes: el servidor solo necesita `node`, y el npm empaquetado en la base
# arrastra CVE propios (cross-spawn, tar, pacote, sigstore...).
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack /opt/yarn-* \
           /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
           /usr/local/bin/yarn /usr/local/bin/yarnpkg

# Usuario no-root por seguridad
RUN addgroup -g 1001 -S nodejs && adduser -S nodeapp -u 1001

# Artefacto autocontenido de Nitro (no necesita node_modules)
COPY --from=builder --chown=nodeapp:nodejs /app/.output ./.output

USER nodeapp

ENV NITRO_HOST=0.0.0.0 \
    NITRO_PORT=3000 \
    HOST=0.0.0.0 \
    PORT=3000

EXPOSE 3000

# Healthcheck contra el endpoint /api/health (wget viene en busybox/alpine)
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", ".output/server/index.mjs"]
