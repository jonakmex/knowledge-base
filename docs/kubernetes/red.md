---
title: Red y túneles
description: port-forward, gestión de túneles abiertos y demo de balanceo entre réplicas
tags: [kubernetes, port-forward, service, tunel, balanceo]
---

Los Services son internos al cluster. Desde tu máquina solo se llegan con un túnel `port-forward`, que hay que dejar corriendo en su propia terminal.

| Ambiente | Puerto local |
|---|---|
| dev | 9081 |
| qa | 9082 |
| prod | 9083 |

### Abrir un túnel a un Service

`9081:80` = puerto local `9081` → puerto `80` del Service.

```bash
kubectl --context docker-desktop port-forward -n dev svc/java-basic-api 9081:80
```

```bash
kubectl --context docker-desktop port-forward -n qa svc/java-basic-api 9082:80
```

```bash
kubectl --context docker-desktop port-forward -n prod svc/java-basic-api 9083:80
```

### Ver qué túneles están abiertos

```bash
pgrep -fl 'port-forward'
```

### Ver qué puertos de túnel están ocupados

```bash
lsof -nP -iTCP:9081-9083 -sTCP:LISTEN
```

### Cerrar el túnel de un puerto

```bash
kill $(lsof -t -nP -iTCP:9081 -sTCP:LISTEN)
```

### Cerrar todos los túneles

:::warning
También cierra los túneles de otros proyectos o clusters, si los hay.
:::

```bash
pkill -f 'port-forward'
```

## Demo: el Service balancea, port-forward no

El **Service** reparte las conexiones entre pods. `port-forward` elige **un solo pod** al abrir el túnel.

### 1. Subir a 2 réplicas

```bash
kubectl --context docker-desktop scale deploy/java-basic-api -n dev --replicas=2
```

### 2. Activar el access log para ver qué pod recibe cada request

La app no registra peticiones por defecto. Esto reinicia los pods.

```bash
kubectl --context docker-desktop set env deploy/java-basic-api -n dev JAVA_TOOL_OPTIONS=-Dreactor.netty.http.server.accessLogEnabled=true
```

```bash
kubectl --context docker-desktop rollout status deploy/java-basic-api -n dev
```

### 3. Lanzar requests contra el Service desde dentro del cluster

Pod temporal con curl contra el DNS del Service; `--rm` lo borra al terminar.

```bash
kubectl --context docker-desktop run curl-test -n dev --rm -it --restart=Never --image=curlimages/curl --command -- sh -c 'for i in 1 2 3 4 5 6 7 8; do curl -s http://java-basic-api/hello; echo; done'
```

### 4. Contar cuántos requests atendió cada pod

Con el Service debe haber reparto entre los dos pods.

```bash
kubectl --context docker-desktop logs -n dev -l app=java-basic-api --prefix --since=1m | grep 'GET /hello' | cut -d' ' -f1 | sort | uniq -c
```

### 5. Repetir con port-forward

Abre el túnel (ver arriba) y lanza 8 requests desde otra terminal.

```bash
for i in $(seq 1 8); do curl -s localhost:9081/hello; echo; done
```

Corre el conteo del paso 4 justo después, para que `--since=1m` no incluya los del paso 3: los 8 nuevos caen en un único pod.

### 6. Limpiar

```bash
kubectl --context docker-desktop set env deploy/java-basic-api -n dev JAVA_TOOL_OPTIONS-
```

```bash
kubectl --context docker-desktop scale deploy/java-basic-api -n dev --replicas=1
```
