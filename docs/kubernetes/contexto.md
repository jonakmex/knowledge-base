---
title: Contexto y seguridad
description: Fijar el contexto de kubectl para no tocar el cluster equivocado
tags: [kubernetes, kubectl, contexto, seguridad]
---

`kubectl` apunta al contexto activo, y puede ser un cluster real. Todos los comandos de este sitio llevan `--context docker-desktop` por esa razón.

### Listar contextos disponibles

```bash
kubectl config get-contexts
```

### Definir un alias con el contexto fijo

```bash
alias k='kubectl --context docker-desktop'
```

### Cambiar el contexto activo

Afecta a **todos** los comandos siguientes, en cualquier terminal. Preferible pasar `--context` en cada comando.

```bash
kubectl config use-context docker-desktop
```
