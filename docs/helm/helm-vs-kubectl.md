---
title: Helm vs kubectl apply
description: Qué problemas de los manifiestos sueltos resolvió Helm en java-basic-api
tags: [helm, kubectl, comparacion, migracion]
---

Comparación basada en la migración de `java-basic-api`, que primero se desplegó con manifiestos en `k8s/` y `kubectl apply`.

| Problema con `kubectl apply` | Con Helm |
|---|---|
| Un archivo copiado por ambiente: añadir una clave obliga a tocar N archivos y se desincronizan | Una plantilla y un `values-<ambiente>.yaml` con solo lo que cambia |
| El tag de la imagen se edita a mano en el YAML | `--set image.tag=0.0.4` |
| Si un ambiente necesita algo más (réplicas, recursos), hay que duplicar o editar antes de aplicar | Se sobreescribe el valor en el `values` de ese ambiente |
| No hay concepto de versión desplegada | Cada release tiene `REVISION` y `APP VERSION` |
| Varios `apply` sueltos, sin rollback del conjunto | `helm rollback` revierte el conjunto completo |
| El namespace es un objeto más en un archivo | `--create-namespace` al instalar |

### Lo que Helm no cambia

El modelo de Kubernetes es el mismo (Pods, Services, probes, resources). Helm genera y gestiona los manifiestos; para entender un fallo siguen sirviendo `describe`, `logs` y `get`.

### Ver exactamente qué va a aplicar Helm

Cuando algo no cuadra, renderiza y lee el YAML final antes de instalar.

```bash
helm template java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml
```

### Costos de usar Helm

- Una capa más: plantillas con sintaxis propia (`{{ ... }}`) difíciles de leer si se abusa.
- Los valores mal indentados o sin `quote` producen errores que solo se ven al renderizar.
- Para un solo objeto simple, `kubectl apply` sigue siendo más directo.
