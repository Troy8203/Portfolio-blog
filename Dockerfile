# --- Stage 1: build ---
FROM node:22.12-alpine AS build

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10 --activate

# Install dependencies first to leverage Docker layer cache
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# --- Stage 2: serve ---
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
