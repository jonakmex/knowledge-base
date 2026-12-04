---
title: Imágenes
description: Construir, etiquetar y copiar imágenes Docker
tags: [docker, imagen, build]
---

### Construir una imagen desde un Dockerfile

`-t` le pone nombre y tag. El `.` es el contexto de build (la carpeta actual, donde está el `Dockerfile`).

```bash
docker build -t java-basic-api:local .
```

### Construir solo hasta un stage

Útil para depurar un Dockerfile multi-stage: se detiene en el stage indicado y la imagen resultante es ese stage.

```bash
docker build --target builder -t java-basic-api:builder .
```

### Etiquetar una imagen con otra versión

No copia la imagen; crea un segundo nombre que apunta a la misma.

```bash
docker tag java-basic-api:local java-basic-api:0.0.3
```

### Copiar una imagen al nodo de Kubernetes (sin registry)

Con docker-desktop el nodo es un contenedor con su propio almacén de imágenes, así que no ve las que construyes con `docker build`. Se exporta con `docker save` y se importa dentro del nodo con `ctr`.

```bash
docker save java-basic-api:0.0.3 | docker exec -i desktop-control-plane ctr -n k8s.io images import -
```

### Listar las imágenes que ve el nodo de Kubernetes

Para comprobar que la importación funcionó.

```bash
docker exec desktop-control-plane crictl images
```
