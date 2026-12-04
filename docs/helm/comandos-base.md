---
title: Comandos base
description: Crear, validar y renderizar un chart con helm create, lint y template, sin tocar el cluster
tags: [helm, chart, template, lint, create]
---

Estos comandos trabajan **solo con archivos locales**: no necesitan cluster ni modifican nada. Son la forma segura de ver qué generaría Helm antes de instalar.

### Ver la versión de Helm

```bash
helm version --short
```

### Crear el esqueleto de un chart

Genera una carpeta con la estructura estándar y plantillas de ejemplo (Deployment, Service, Ingress, HPA…). Sirve para ver cómo es un chart; el nuestro se escribe a la medida.

```bash
helm create demo
```

### Validar un chart

Revisa la estructura y la sintaxis de las plantillas. Los `[INFO]` (como "icon is recommended") son sugerencias, no errores; el resultado importante es `0 chart(s) failed`.

```bash
helm lint demo
```

### Renderizar las plantillas sin instalar

Imprime los manifiestos finales. El primer argumento es el **nombre del release**, que Helm usa como prefijo en los nombres de los objetos (`mi-release-demo`).

```bash
helm template mi-release demo
```

### Renderizar con un valor sobreescrito

`--set` cambia un valor de `values.yaml` solo para este comando.

```bash
helm template mi-release demo --set replicaCount=3
```

### Renderizar con un archivo de valores

Los valores del archivo sobreescriben a los de `values.yaml`. Así se separan los ambientes.

```bash
helm template mi-release demo -f values-dev.yaml
```

### Renderizar un solo archivo del chart

`-s` (`--show-only`) limita la salida a una plantilla.

```bash
helm template mi-release demo -s templates/service.yaml
```

### Comparar lo renderizado con un manifiesto existente

Útil al migrar de `kubectl apply` a Helm: el objetivo es que la diferencia sea vacía o solo labels.

```bash
helm template mi-release demo -s templates/deployment.yaml | diff - k8s/app/deployment.yaml
```

### Ver los releases instalados

Con `-A` incluye todos los namespaces. Vacío = Helm todavía no ha instalado nada en el cluster.

```bash
helm list --kube-context docker-desktop -A
```

:::tip Mismo cuidado que con kubectl
Los comandos que sí hablan con el cluster (`install`, `upgrade`, `list`, `uninstall`) llevan `--kube-context docker-desktop`, igual que usamos `--context` en kubectl.
:::
