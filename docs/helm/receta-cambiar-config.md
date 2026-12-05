---
title: Receta, cambiar un valor de configuración
description: Cambiar un valor de ConfigMap en dev, aplicarlo con Helm, reiniciar los pods y replicarlo a qa y prod
tags: [helm, receta, configmap, values, upgrade, rollout, ambientes]
---

Caso: `APP_NAME` de dev pasa de `kube.dev` a `app.dev`. Se prueba primero en dev y luego se replica a los ambientes superiores.

:::warning Un upgrade no reinicia los pods
Solo cambia el ConfigMap; el Deployment queda idéntico, así que Helm no hace rollout. Las variables de entorno se leen al arrancar: sin reiniciar, los pods siguen con el valor viejo.
:::

### 1. Cambiar el valor en el archivo del ambiente

```yaml title="helm/java-basic-api/values-dev.yaml"
app:
  host: kube-dev
  name: app.dev
```

### 2. Ver qué cambiará, sin aplicar

`--dry-run=server` valida contra el cluster; el `grep` deja solo el ConfigMap, donde debe aparecer el valor nuevo.

```bash
helm upgrade java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --kube-context docker-desktop --dry-run=server | grep -A4 "kind: ConfigMap"
```

### 3. Aplicar el cambio

Crea una revisión nueva del release (visible en `helm history`).

```bash
helm upgrade --install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop --wait
```

### 4. Reiniciar los pods para que lean el valor nuevo

```bash
kubectl --context docker-desktop rollout restart deploy/java-basic-api -n dev
```

```bash
kubectl --context docker-desktop rollout status deploy/java-basic-api -n dev
```

### 5. Comprobar el resultado

Con el túnel a dev abierto (ver [Red y túneles](../kubernetes/red.mdx)), la respuesta debe mostrar el valor nuevo.

```bash
curl -s localhost:9081/hello
```

Resultado esperado: `Hello from [kube-dev] [app.dev]`.

### 6. Commit y replicar a los demás ambientes

Con dev validado, se hace el commit y se repiten los pasos 1 a 5 cambiando el archivo y el namespace: `values-qa.yaml` con `-n qa` y luego `values-prod.yaml` con `-n prod`.

## Notas

- **Rollback:** `helm rollback` también restaura el ConfigMap anterior, pero igual hay que reiniciar los pods (paso 4). Ver [Ciclo de vida](ciclo-de-vida.md).
- **Un ambiente a la vez:** cada `values-<ambiente>.yaml` es independiente. Cambiar dev no toca qa ni prod.

## Mejora opcional: reinicio automático

El paso 4 se puede eliminar poniendo en el pod template un hash del ConfigMap. Cualquier cambio de configuración cambia el hash, el pod template cambia y `helm upgrade` hace el rollout por sí solo. Es un patrón estándar de Helm.

```yaml title="templates/deployment.yaml, dentro de spec.template.metadata"
annotations:
  checksum/config: {{ include (print $.Template.BasePath "/configmap.yaml") . | sha256sum }}
```

:::info Estado
Esta mejora **no está aplicada** todavía en el chart de `java-basic-api`; por ahora el reinicio del paso 4 es manual.
:::
