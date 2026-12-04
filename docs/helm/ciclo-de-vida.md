---
title: Ciclo de vida
description: Listar, inspeccionar, actualizar, revertir y desinstalar releases con Helm
tags: [helm, release, upgrade, rollback, history, uninstall, status]
---

Cada `install` o `upgrade` crea una **revisión** numerada. Los ejemplos usan el release `java-basic-api` en el namespace `dev`.

### Listar los releases de todos los namespaces

La columna `APP VERSION` sale de `Chart.yaml`, no del tag de la imagen: un `--set image.tag=...` **no** la cambia.

```bash
helm list -A --kube-context docker-desktop
```

### Ver el estado de un release

```bash
helm status java-basic-api -n dev --kube-context docker-desktop
```

### Ver los valores con los que se instaló

Solo muestra lo que se sobreescribió (`-f` y `--set`). Con `--all` incluye también los defaults del chart.

```bash
helm get values java-basic-api -n dev --kube-context docker-desktop
```

### Actualizar la imagen de un release

`--wait` espera a que los pods estén listos y `--timeout` limita la espera. Si no se cumple, el upgrade queda `failed`.

```bash
helm upgrade java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml --set image.tag=0.0.2 -n dev --kube-context docker-desktop --wait --timeout 90s
```

### Ver el historial de revisiones

Muestra cada revisión con su estado (`deployed`, `superseded`, `failed`) y el motivo del fallo.

```bash
helm history java-basic-api -n dev --kube-context docker-desktop
```

### Volver a una revisión anterior

El rollback **no borra** historial: crea una revisión nueva con el contenido de la elegida (por ejemplo "Rollback to 2" como revisión 4).

```bash
helm rollback java-basic-api 2 -n dev --kube-context docker-desktop --wait --timeout 90s
```

### Volver a los valores base de un ambiente

Un `upgrade` sin `--set` descarta los overrides anteriores y regresa al `values.yaml` + `values-<ambiente>.yaml`.

```bash
helm upgrade java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --kube-context docker-desktop --wait --timeout 90s
```

### Desinstalar un release

Borra los objetos del chart (Deployment, Service, ConfigMap) pero **no el namespace**, porque lo creó `--create-namespace`, no el chart. Si quieres borrarlo también, hazlo aparte.

```bash
helm uninstall java-basic-api -n qa --kube-context docker-desktop
```

```bash
kubectl --context docker-desktop delete namespace qa
```

## Qué pasa cuando un upgrade falla

Probado con `--set image.tag=0.0.99` (tag que no existe):

- El upgrade termina con `UPGRADE FAILED` al agotar `--timeout`, y la revisión queda `failed`.
- El pod viejo **sigue sirviendo** (rolling update): el pod nuevo queda en `ImagePullBackOff` y no recibe tráfico.
- `helm rollback` a la última revisión buena lo arregla.
- Mientras el pod roto termina de eliminarse, `kubectl get pods -o jsonpath` puede mostrar ambas imágenes a la vez.

## Helm uninstall vs kubectl delete namespace

| | `helm uninstall` | `kubectl delete namespace` |
|---|---|---|
| Qué borra | Solo los objetos del release | Todo lo del namespace, venga de donde venga |
| Namespace | Queda `Active` | Se elimina |
| Historial de revisiones | Se elimina con el release | Se elimina junto con los secretos del release |
| Cuándo usarlo | Quitar la app y conservar el ambiente | Desmontar el ambiente completo |
