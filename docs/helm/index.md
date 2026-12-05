---
title: Helm
sidebar_position: 3
---

Helm es el gestor de paquetes de Kubernetes: toma plantillas YAML más un archivo de valores y produce los manifiestos que se aplican al cluster. Versión usada: Helm 4.2.

| Página | Para qué |
|---|---|
| [Mapa de proceso](mapa.mdx) | Los flujos de Helm en cuadros; clic para ver cada comando |
| [Comandos base](comandos-base.mdx) | `create`, `lint`, `template`, y qué hace cada uno |
| [Anatomía de un chart](anatomia-chart.md) | Cada archivo con su responsabilidad y un ejemplo comentado |
| [Escribir un chart](escribir-chart.mdx) | Pasar manifiestos a plantillas y verificar equivalencia |
| [Ambientes](ambientes.mdx) | Un values por ambiente, install con `--create-namespace`, dry-run |
| [Ciclo de vida](ciclo-de-vida.mdx) | list, status, upgrade, history, rollback y uninstall |
| [Receta, cambiar un valor de configuración](receta-cambiar-config.mdx) | Editar values, upgrade, reiniciar pods y replicar a qa y prod |
| [Receta, hacer rollback de un cambio](receta-rollback.mdx) | Volver a una revisión, reiniciar pods y dejar el archivo consistente |
| [Receta, desinstalar un ambiente](receta-desinstalar.mdx) | Quitar la app o el ambiente completo y verificar la limpieza |
| [Helm vs kubectl apply](helm-vs-kubectl.mdx) | Qué problemas resolvió y qué costo tiene |

## Conceptos

| Concepto | Qué es |
|---|---|
| **Chart** | El paquete: una carpeta con plantillas, valores por defecto y metadatos. |
| **Release** | Una instalación concreta de un chart en el cluster, con nombre propio. Un mismo chart puede instalarse varias veces (dev, qa, prod). |
| **Values** | Los parámetros del chart. `values.yaml` trae los defaults; se sobreescriben con `-f archivo.yaml` o `--set`. |
| **Template** | Un YAML con huecos (`{{ .Values.x }}`) que Helm rellena al renderizar. |
| **Revision** | Cada `install` o `upgrade` de un release crea una revisión numerada, y a cualquiera se puede volver con rollback. |

### Estructura de un chart

```text
mi-chart/
├── Chart.yaml        # nombre, version del chart, appVersion
├── values.yaml       # valores por defecto
├── templates/        # plantillas que se renderizan a manifiestos
│   ├── deployment.yaml
│   └── service.yaml
└── .helmignore       # archivos que no entran al paquete
```

### Flujo mental

```text
templates/ + values.yaml (+ -f values-dev.yaml / --set)
        │
        ▼   helm template / helm install
manifiestos YAML renderizados ──► cluster (queda registrado como release + revision)
```

:::info Dos versiones en Chart.yaml
`version` es la versión del **chart** (la empaquetación); `appVersion` es la de **la app** que despliega (por ejemplo el tag de la imagen). Cambian por razones distintas.
:::

## Qué resuelve respecto a `kubectl apply`

- Un solo conjunto de plantillas para todos los ambientes: lo que cambia vive en un `values-<ambiente>.yaml` pequeño, no en una copia de cada manifiesto.
- Parametrizar valores (tag de imagen, réplicas) sin editar el YAML.
- Versión desplegada por release e historial de revisiones, con rollback del conjunto completo.
