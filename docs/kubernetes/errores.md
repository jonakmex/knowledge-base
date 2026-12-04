---
title: Errores frecuentes
description: Estados de pod comunes, su causa habitual y dónde mirar
tags: [kubernetes, troubleshooting, ImagePullBackOff, CrashLoopBackOff, Pending]
---

| Estado | Causa habitual | Dónde mirar |
|---|---|---|
| `ImagePullBackOff` / `ErrImagePull` | La imagen no existe en el nodo ni en el registry, o el tag está mal | `kubectl describe pod` → Events |
| `CrashLoopBackOff` | La app arranca y muere | `kubectl logs <pod> --previous` |
| `Pending` | Sin recursos o sin nodo donde programar | `kubectl describe pod` |
| `OOMKilled` | Memoria por encima del `limits.memory` | `kubectl describe pod` → Last State |
| Service sin respuesta | Los `labels` y el `selector` no coinciden | `kubectl get endpoints <svc>`: vacío = no hay pods elegidos |
| `/hello` no responde desde tu máquina | El túnel `port-forward` no está abierto | `pgrep -fl 'port-forward'` |

### Comprobar los endpoints de un Service

```bash
kubectl --context docker-desktop get endpoints java-basic-api -n dev
```
