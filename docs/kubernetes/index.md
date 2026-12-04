---
title: Kubernetes
sidebar_position: 2
---

Comandos y conceptos de Kubernetes que hemos usado desplegando `java-basic-api` en el cluster local de docker-desktop (ambientes `dev`, `qa` y `prod` como namespaces).

| Página | Para qué |
|---|---|
| [Contexto y seguridad](contexto.md) | Fijar el cluster antes de tocar nada |
| [Desplegar](desplegar.md) | Ambientes, `apply`, configuración, reinicios y borrado |
| [Inspeccionar](inspeccionar.md) | Pods, logs, describe, exec |
| [Red y túneles](red.md) | `port-forward`, túneles abiertos y demo de balanceo |
| [Probes y recursos](probes-recursos.md) | Startup, readiness, liveness, requests y limits |
| [Errores frecuentes](errores.md) | Estados de pod y dónde mirar |

## Conceptos mínimos

| Objeto | Para qué sirve |
|---|---|
| **Pod** | La unidad que corre: uno o más contenedores. Efímero. |
| **Deployment** | Mantiene N réplicas de un Pod y gestiona las actualizaciones (rolling update). |
| **Service** | Dirección y DNS estables que enrutan a los Pods por *label selector*. |
| **ConfigMap** | Configuración no sensible (clave-valor). |
| **Secret** | Igual que ConfigMap, para datos sensibles. Va en base64, **no** cifrado. |
| **Namespace** | División lógica del cluster. Sirve para separar ambientes o equipos. |

:::tip Regla de oro
Los `labels` del Pod, el `selector` del Deployment y el `selector` del Service deben coincidir. Si no, el Deployment no adopta los Pods o el Service no encuentra a quién enviar tráfico.
:::

## Catálogo de objetos

Los más usados, agrupados por categoría (no es la lista completa).

| Categoría | Objeto (`kind`) | Descripción |
|---|---|---|
| **Cargas de trabajo** | Pod | Unidad mínima: uno o más contenedores que comparten red y almacenamiento. Efímero. |
| | ReplicaSet | Mantiene N copias de un pod. Lo crea el Deployment, casi nunca se usa directo. |
| | Deployment | Gestiona réplicas y actualizaciones (rolling update) de pods sin estado. El más común. |
| | StatefulSet | Como un Deployment, pero con identidad estable y almacenamiento propio por pod (bases de datos). |
| | DaemonSet | Un pod en cada nodo (agentes de logs, monitoreo). |
| | Job | Ejecuta una tarea hasta que termina con éxito. |
| | CronJob | Crea Jobs según un horario (estilo cron). |
| **Red** | Service | IP y DNS estables con balanceo hacia un conjunto de pods. |
| | Ingress | Entrada HTTP/HTTPS externa: enruta por dominio y ruta hacia Services. |
| | IngressClass | Indica qué controlador (nginx, traefik…) atiende los Ingress. |
| | NetworkPolicy | Reglas de firewall: qué pods pueden comunicarse con cuáles. |
| | Gateway / HTTPRoute | Sucesores del Ingress (Gateway API), más expresivos. |
| **Configuración** | ConfigMap | Configuración no sensible (clave-valor o archivos). |
| | Secret | Datos sensibles (contraseñas, tokens). En base64, no cifrado por defecto. |
| **Almacenamiento** | Volume | Directorio accesible por los contenedores de un pod (definido dentro del pod). |
| | PersistentVolume (PV) | Almacenamiento real disponible en el cluster. |
| | PersistentVolumeClaim (PVC) | Petición de almacenamiento que hace un pod; se enlaza a un PV. |
| | StorageClass | Define tipos de almacenamiento y cómo se aprovisionan dinámicamente. |
| **Organización y acceso** | Namespace | División lógica del cluster (ambientes, equipos). |
| | ServiceAccount | Identidad de un pod frente al API de Kubernetes. |
| | Role / ClusterRole | Conjunto de permisos (en un namespace / en todo el cluster). |
| | RoleBinding / ClusterRoleBinding | Asigna un Role a un usuario o ServiceAccount. |
| **Recursos y escalado** | ResourceQuota | Límite total de recursos que puede consumir un namespace. |
| | LimitRange | Valores mínimos, máximos y por defecto de recursos por pod o contenedor. |
| | HorizontalPodAutoscaler (HPA) | Ajusta el número de réplicas según CPU, memoria u otra métrica. |
| | PodDisruptionBudget (PDB) | Mínimo de pods que deben seguir disponibles durante mantenimientos. |
| **Extensión** | CustomResourceDefinition (CRD) | Define tipos de objeto nuevos (los usan operadores como cert-manager o Prometheus). |

### Listar los tipos de objeto de tu cluster

Varían según lo que tengas instalado.

```bash
kubectl api-resources
```

### Ver la documentación de cualquier campo

```bash
kubectl explain deployment.spec
```
