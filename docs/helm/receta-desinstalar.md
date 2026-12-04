---
title: Receta, desinstalar un ambiente
description: Quitar una app desplegada con Helm de un ambiente, con o sin borrar el namespace, y verificar que quedó limpio
tags: [helm, receta, uninstall, namespace, limpieza, undeploy]
---

Caso: quitar `java-basic-api` del ambiente dev. Hay dos niveles de limpieza.

| | Solo la app | Ambiente completo |
|---|---|---|
| Comando | `helm uninstall` | `helm uninstall` + `kubectl delete namespace` |
| Borra | Deployment, Service y ConfigMap del release | Lo anterior y el namespace con todo lo que contenga |
| Namespace | Queda `Active` y vacío | Se elimina |
| Historial de revisiones | Se elimina | Se elimina |

## Opción A: desinstalar solo la app

### 1. Desinstalar el release

Los objetos desaparecen; el namespace `dev` se conserva porque lo creó `--create-namespace`, no el chart.

```bash
helm uninstall java-basic-api -n dev --kube-context docker-desktop
```

## Opción B: desmontar el ambiente completo

### 1. Desinstalar el release

```bash
helm uninstall java-basic-api -n dev --kube-context docker-desktop
```

### 2. Borrar el namespace

:::warning Borra todo el namespace
Elimina cualquier objeto que haya dentro, aunque no venga de este chart.
:::

```bash
kubectl --context docker-desktop delete namespace dev
```

:::info El orden no es obligatorio
Helm guarda el release en Secrets dentro del namespace, así que borrarlo primero también elimina el historial. Hacer `uninstall` antes es más limpio: los objetos se quitan por el camino normal del release.
:::

## Verificar que quedó limpio

### Ver que no quedan releases

```bash
helm list -n dev --kube-context docker-desktop
```

### Ver que no quedan objetos

Con la opción A debe salir vacío (salvo el ConfigMap `kube-root-ca.crt`, que Kubernetes crea en cada namespace).

```bash
kubectl --context docker-desktop get all,cm -n dev
```

### Ver que el namespace ya no existe (opción B)

Debe responder `NotFound`.

```bash
kubectl --context docker-desktop get namespace dev
```

## Lo que no se borra

- **La imagen** `java-basic-api:0.0.3` sigue en el nodo, porque vive ahí y no en el namespace.
- **Los túneles `port-forward`** al ambiente pueden quedar como procesos colgados. Ciérralo por puerto:

```bash
kill $(lsof -t -nP -iTCP:9081 -sTCP:LISTEN)
```

## Volver a desplegar

El mismo comando que crea el ambiente lo recrea, tanto si queda el namespace como si no.

```bash
helm upgrade --install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop --wait
```

Ver también [Ciclo de vida](ciclo-de-vida.md) y [Ambientes](ambientes.md).
