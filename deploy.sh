#!/usr/bin/env sh
# Build y push de la imagen a Docker Hub.
#
# Uso:
#   ./deploy.sh            # build + push con tag "latest" y el sha corto de git
#   ./deploy.sh v1.2.0     # build + push con tag "v1.2.0" y "latest"
#
# Variables (opcionales, se pueden exportar antes de ejecutar):
#   DOCKER_USER   usuario de Docker Hub
#   IMAGE_NAME    nombre del repositorio/imagen
set -eu

DOCKER_USER="${DOCKER_USER:-troy8203}"
IMAGE_NAME="${IMAGE_NAME:-portfolio-blog}"
IMAGE="$DOCKER_USER/$IMAGE_NAME"

GIT_SHA="$(git rev-parse --short HEAD 2>/dev/null || echo dev)"
TAG="${1:-$GIT_SHA}"

echo "==> Building $IMAGE:$TAG"
docker build -t "$IMAGE:$TAG" -t "$IMAGE:latest" .

echo "==> Logging in to Docker Hub as $DOCKER_USER"
docker login -u "$DOCKER_USER"

echo "==> Pushing $IMAGE:$TAG and $IMAGE:latest"
docker push "$IMAGE:$TAG"
docker push "$IMAGE:latest"

echo "==> Done: https://hub.docker.com/r/$IMAGE"
