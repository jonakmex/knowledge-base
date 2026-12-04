---
title: Probes y recursos
description: startupProbe, readinessProbe, livenessProbe, requests y limits en el Deployment
tags: [kubernetes, probes, liveness, readiness, startup, resources, oom]
---

Van dentro del contenedor del Deployment.

| Pieza | Qué hace si falla / se excede |
|---|---|
| `startupProbe` | Corre sola al arrancar; mientras no pase, **no se ejecutan** liveness ni readiness. Si agota `failureThreshold` × `periodSeconds`, reinicia el contenedor. |
| `readinessProbe` | El pod sale de los endpoints del Service: **no recibe tráfico**, pero no se reinicia. |
| `livenessProbe` | Tras `failureThreshold` fallos seguidos, Kubernetes **reinicia** el contenedor. |
| `resources.requests` | Lo que el scheduler reserva para ubicar el pod. |
| `resources.limits` | Techo. Memoria excedida = `OOMKilled`; CPU excedida = throttling. |

### Probes de Spring Boot en el Deployment

Con `management.endpoint.health.probes.enabled=true` la app expone `/actuator/health/liveness` y `/actuator/health/readiness`. Así una dependencia caída saca al pod del Service sin provocar reinicios en bucle.

```yaml
startupProbe:
  httpGet:
    path: /actuator/health/liveness
    port: 8080
  periodSeconds: 2
  timeoutSeconds: 3
  failureThreshold: 30
readinessProbe:
  httpGet:
    path: /actuator/health/readiness
    port: 8080
  periodSeconds: 5
  timeoutSeconds: 3
livenessProbe:
  httpGet:
    path: /actuator/health/liveness
    port: 8080
  periodSeconds: 10
  timeoutSeconds: 3
  failureThreshold: 3
```

### Requests y limits

```yaml
resources:
  requests:
    cpu: 100m
    memory: 256Mi
  limits:
    cpu: "1"
    memory: 512Mi
```

### Criterios que aprendimos

- Para apps de arranque lento (JVM) usa `startupProbe` en vez de `initialDelaySeconds`: no adivinas cuánto tarda, y liveness/readiness quedan estrictas.
- Los `connection refused` de la startup probe en los eventos son normales: el puerto aún no está abierto.
- `timeoutSeconds` de 1s (el default) es justo para una JVM recién arrancada con poca CPU: sube a 3.
- Con `-XX:MaxRAMPercentage=75` el heap llega al 75% del límite de memoria. Deja margen (metaspace, hilos, buffers) o el pod muere por `OOMKilled`.

### Ver por qué falló una probe

Sección **Events** del describe.

```bash
kubectl --context docker-desktop describe pod <pod> -n dev
```
