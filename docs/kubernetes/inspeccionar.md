---
title: Inspeccionar
description: Ver pods, logs, eventos y entrar a un pod
tags: [kubernetes, get, describe, logs, exec]
---

### Ver los pods de un ambiente

```bash
kubectl --context docker-desktop get pods -n dev
```

### Ver todo lo que hay en un namespace

```bash
kubectl --context docker-desktop get all -n dev
```

### Ver los pods de la app en todos los ambientes

```bash
kubectl --context docker-desktop get pods -A | grep java-basic-api
```

### Ver pods con su IP y nodo

La columna IP sirve para comparar con los endpoints del Service.

```bash
kubectl --context docker-desktop get pods -n dev -o wide
```

### Detalle y eventos de un pod

Primer lugar donde mirar si algo falla: la sección **Events** del final.

```bash
kubectl --context docker-desktop describe pod <pod> -n dev
```

### Ver logs en vivo de un Deployment

```bash
kubectl --context docker-desktop logs -f deploy/java-basic-api -n dev
```

### Ver logs del contenedor anterior (tras un crash)

```bash
kubectl --context docker-desktop logs <pod> -n dev --previous
```

### Ver logs de todas las réplicas con el nombre del pod

`--prefix` antepone el pod a cada línea; `-l` selecciona por label.

```bash
kubectl --context docker-desktop logs -n dev -l app=java-basic-api --prefix --since=1m
```

### Entrar a un pod

```bash
kubectl --context docker-desktop exec -it <pod> -n dev -- sh
```

### Ver las variables de entorno de un pod

```bash
kubectl --context docker-desktop exec <pod> -n dev -- env
```

### Ver a qué pods apunta un Service

Si la lista de endpoints está vacía, el `selector` del Service no coincide con los labels de los pods.

```bash
kubectl --context docker-desktop get endpointslices -n dev -l kubernetes.io/service-name=java-basic-api
```
