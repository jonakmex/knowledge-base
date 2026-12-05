---
title: Desplegar
description: Crear ambientes, aplicar manifiestos, configuración, reinicios y borrado
tags: [kubernetes, apply, namespace, configmap, rollout, deploy]
---

:::info java-basic-api ya se despliega con Helm
Esta página cubre el modelo con `kubectl apply` (útil para manifiestos sueltos y para entender qué genera Helm). Para el despliegue del proyecto ver [Helm → Ambientes](../helm/ambientes.md) y [Helm → Ciclo de vida](../helm/ciclo-de-vida.md).
:::

## Patrón con kubectl: manifiestos compartidos y config por ambiente

- Los manifiestos que no cambian (Deployment, Service) **no llevan namespace**: se elige al aplicar con `-n`.
- Lo que cambia por ambiente (Namespace + ConfigMap) vive en un archivo por ambiente.
- El orden importa: primero el ambiente, luego la app.

### Crear un ambiente (namespace + ConfigMap)

```bash
kubectl --context docker-desktop apply -f envs/dev.yaml
```

### Desplegar la app en un ambiente

El `-n` decide en qué namespace cae el Deployment y el Service.

```bash
kubectl --context docker-desktop apply -n dev -f app/
```

### Esperar a que el despliegue esté listo

```bash
kubectl --context docker-desktop rollout status deploy/java-basic-api -n dev
```

### Validar un manifiesto sin aplicarlo

```bash
kubectl apply --dry-run=server -f archivo.yaml
```

### Ver qué cambiaría un apply

```bash
kubectl diff -f archivo.yaml
```

## Configuración

### Inyectar todas las claves de un ConfigMap como variables de entorno

```yaml
envFrom:
  - configMapRef:
      name: mi-config
```

### Inyectar una sola clave con otro nombre de variable

```yaml
env:
  - name: APP_HOST
    valueFrom:
      configMapKeyRef:
        name: mi-config
        key: APP_HOST
```

:::info Precedencia
Lo que define Kubernetes en el contenedor **sobreescribe** el `ENV` de la imagen.
:::

### Reiniciar para que el pod lea un ConfigMap modificado

Cambiar un ConfigMap **no reinicia** los pods: las variables se leen al arrancar.

```bash
kubectl --context docker-desktop rollout restart deploy/java-basic-api -n dev
```

### Escalar réplicas

Comando imperativo: el YAML sigue diciendo 1 réplica, y un `apply` posterior lo devuelve a 1.

```bash
kubectl --context docker-desktop scale deploy/java-basic-api -n dev --replicas=2
```

### Definir o quitar una variable de entorno en caliente

Reinicia los pods. Con un `-` al final de la clave se elimina.

```bash
kubectl --context docker-desktop set env deploy/java-basic-api -n dev JAVA_TOOL_OPTIONS=-Dreactor.netty.http.server.accessLogEnabled=true
```

```bash
kubectl --context docker-desktop set env deploy/java-basic-api -n dev JAVA_TOOL_OPTIONS-
```

## Borrar y recrear

### Borrar un ambiente completo

Elimina todo lo que contiene el namespace: Deployment, pods, Service y ConfigMap. Con releases de Helm, ver la diferencia con `helm uninstall` en [Ciclo de vida](../helm/ciclo-de-vida.md).

```bash
kubectl --context docker-desktop delete namespace dev
```

### Borrar los tres ambientes

```bash
kubectl --context docker-desktop delete namespace dev qa prod
```

### Comprobar que el namespace ya no existe

Debe responder `NotFound`.

```bash
kubectl --context docker-desktop get namespace dev
```

La imagen no se pierde al borrar: vive en el nodo, no en el namespace. Para recrear, repite los pasos de crear ambiente y desplegar.

## Imagen local en docker-desktop

El nodo tiene su **propio** almacén de imágenes y no ve las de `docker build`. Cómo copiarla está en [Docker → Imágenes](../docker/imagenes.mdx).

Con una imagen local el Deployment necesita `imagePullPolicy: IfNotPresent` (o `Never`) y un tag fijo: con `:latest` Kubernetes intenta descargarla siempre.
