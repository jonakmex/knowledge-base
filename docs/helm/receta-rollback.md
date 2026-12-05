---
title: Receta, hacer rollback de un cambio
description: Volver a una revisión anterior de un release de Helm, reiniciar los pods y dejar el archivo de values consistente
tags: [helm, receta, rollback, history, configmap, rollout]
---

Caso: se aplicó el cambio de [cambiar un valor de configuración](receta-cambiar-config.md) en dev y hay que revertirlo. Los ejemplos suponen que dev estaba en la revisión 5 antes del cambio (la 6 es la que se quiere deshacer).

:::info Si aún no aplicaste el cambio
No necesitas rollback: basta con deshacer la edición del archivo de values. El rollback es para cambios que ya están en el cluster.
:::

### 1. Ver el historial y elegir la revisión a la que volver

Busca la última revisión buena, normalmente la `superseded` anterior al cambio.

```bash
helm history java-basic-api -n dev --kube-context docker-desktop
```

### 2. Volver a esa revisión

`--wait` espera a que los pods estén listos. El rollback **no borra** historial: crea una revisión nueva (la 7, "Rollback to 5") con el contenido de la elegida.

```bash
helm rollback java-basic-api 5 -n dev --kube-context docker-desktop --wait --timeout 90s
```

### 3. Reiniciar los pods

El rollback restaura el ConfigMap, pero los pods siguen con el valor viejo de las variables hasta reiniciarse.

```bash
kubectl --context docker-desktop rollout restart deploy/java-basic-api -n dev
```

```bash
kubectl --context docker-desktop rollout status deploy/java-basic-api -n dev
```

### 4. Comprobar el resultado

Con el túnel a dev abierto (ver [Red y túneles](../kubernetes/red.mdx)).

```bash
curl -s localhost:9081/hello
```

Resultado esperado: `Hello from [kube-dev] [kube.dev]`.

### 5. Dejar el archivo consistente con el cluster

:::warning El rollback solo cambia el cluster
Tu `values-dev.yaml` sigue diciendo `app.dev`. Si alguien corre `helm upgrade` después, el cambio se reaplica. Para revertir de forma definitiva, deshaz también el cambio en el archivo.
:::

Si el cambio ya estaba commiteado:

```bash
git revert <commit>
```

Si solo está editado sin commit:

```bash
git checkout -- helm/java-basic-api/values-dev.yaml
```

## Notas

- **Revertir un ambiente no afecta a los demás:** cada release tiene su propio historial. Si ya replicaste el cambio a qa o prod, haz el rollback en cada uno con su `-n`.
- **Rollback de un upgrade fallido:** el procedimiento es el mismo; el pod viejo sigue sirviendo mientras tanto. Ver [Ciclo de vida](ciclo-de-vida.md).
- **Si automatizas el reinicio** con el hash del ConfigMap (mejora opcional de la [otra receta](receta-cambiar-config.md)), el paso 3 deja de ser necesario.
