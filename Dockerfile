# --- Build stage -------------------------------------------------------------
FROM node:22-alpine AS build

RUN npm install -g pnpm@10

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# --- Runtime stage -----------------------------------------------------------
FROM joseluisq/static-web-server:2 AS runtime

ENV SERVER_ROOT=/public \
    SERVER_PORT=80 \
    SERVER_COMPRESSION=true \
    SERVER_CACHE_CONTROL_HEADERS=true

COPY --from=build /app/dist /public

EXPOSE 80
