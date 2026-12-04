---
title: Contenedores
description: Correr, ver logs y detener contenedores
tags: [docker, contenedor, run]
---

### Correr un contenedor y publicar un puerto

`-p 8081:8080` expone el puerto 8080 del contenedor en el 8081 de tu máquina. `--rm` lo borra al detenerse.

```bash
docker run --rm -p 8081:8080 java-basic-api:local
```

### Correr en segundo plano con nombre

`-d` lo suelta de la terminal; `--name` permite referirlo después en `logs` y `stop`.

```bash
docker run -d --rm --name java-basic-api -p 8081:8080 java-basic-api:local
```

### Pasar una variable de entorno

`-e` sobreescribe el valor por defecto de la imagen (aquí `APP_HOST`, que en la imagen vale `docker`).

```bash
docker run --rm -p 8081:8080 -e APP_HOST=otro java-basic-api:local
```

### Ver logs en vivo

`-f` sigue el log (como `tail -f`). `Ctrl+C` sale sin detener el contenedor.

```bash
docker logs -f java-basic-api
```

### Detener un contenedor

Con `--rm` en el `run`, al detenerlo también se elimina.

```bash
docker stop java-basic-api
```
