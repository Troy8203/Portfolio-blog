#!/usr/bin/env sh
# Build limpio de la imagen y push a Docker Hub.
#
# Uso:
#   ./deploy.sh              # build + push con tag "latest"
#   ./deploy.sh v1.2.0       # build + push con tag "v1.2.0" (y tambien "latest")
#
# Variables (exporta o edita los defaults):
#   DOCKER_USER   usuario de Docker Hub
#   IMAGE_NAME    nombre del repositorio/imagen

set -eu

DOCKER_USER="${DOCKER_USER:-troy8203}"
IMAGE_NAME="${IMAGE_NAME:-portfolio-blog}"
TAG="${1:-latest}"

IMAGE="$DOCKER_USER/$IMAGE_NAME"

echo "==> Login en Docker Hub ($DOCKER_USER)"
docker login -u "$DOCKER_USER"

echo "==> Build limpio: $IMAGE:$TAG"
docker build --pull --no-cache -t "$IMAGE:$TAG" .

if [ "$TAG" != "latest" ]; then
    docker tag "$IMAGE:$TAG" "$IMAGE:latest"
fi

echo "==> Push a Docker Hub"
docker push "$IMAGE:$TAG"
if [ "$TAG" != "latest" ]; then
    docker push "$IMAGE:latest"
fi

echo "==> Listo: https://hub.docker.com/r/$DOCKER_USER/$IMAGE_NAME"
