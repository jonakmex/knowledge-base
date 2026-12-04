---
title: Anatomía de un chart
description: Cada archivo de un chart de Helm con su responsabilidad y un ejemplo comentado de java-basic-api
tags: [helm, chart, values, templates, Chart.yaml, anatomia, referencia]
---

Qué hace cada archivo del chart de `java-basic-api` y cómo se conectan. Los comentarios `#` de los ejemplos son explicativos; los archivos reales están completos en [Ejemplo con Helm](../ejemplos/helm-chart.md).

```text
helm/java-basic-api/
├── Chart.yaml                 identidad del chart
├── values.yaml                valores por defecto
├── values-dev.yaml            lo que cambia en dev  (igual qa, prod)
└── templates/
    ├── deployment.yaml        qué corre y cómo
    ├── service.yaml           cómo se llega a los pods
    └── configmap.yaml         configuración inyectada al contenedor
```

## Cómo se conectan

```text
values.yaml ──┐
values-dev.yaml ──┼─► Helm fusiona (el último gana) ─► .Values ─► templates/*.yaml ─► manifiestos
--set clave=valor ─┘                                  .Release.Name ─┘
                                                      .Chart.* (de Chart.yaml)
```

Orden de prioridad, de menor a mayor: `values.yaml` → `-f values-dev.yaml` → `--set`.

## Chart.yaml

**Responsabilidad:** identificar el chart. Es el único archivo obligatorio junto con `templates/`. No lleva configuración de la app.

```yaml
apiVersion: v2              # formato del chart (v2 = Helm 3 y 4)
name: java-basic-api        # nombre del chart (no del release)
description: API reactiva base (Spring Boot, WebFlux)
type: application           # application se instala; library solo aporta plantillas
version: 0.1.0              # versión del CHART: súbela al cambiar plantillas o values
appVersion: "0.0.3"         # versión de la APP que despliega (informativa, va entre comillas)
```

## values.yaml

**Responsabilidad:** ser la interfaz del chart. Declara **todos** los parámetros con un valor por defecto sensato; las plantillas leen de aquí.

```yaml
replicaCount: 1                  # se lee como .Values.replicaCount

image:
  repository: java-basic-api     # .Values.image.repository
  tag: "0.0.3"                   # el valor que más cambia: se sobreescribe con --set image.tag=
  pullPolicy: IfNotPresent       # imagen local en el nodo: no intentar descargarla

app:                             # lo que cada ambiente sobreescribe
  host: local
  name: local

service:
  port: 80                       # puerto del Service
  targetPort: 8080               # puerto del contenedor (lo usan Service y Deployment)

probes:                          # fijas para todos los ambientes (decisión del proyecto)
  startup:
    path: /actuator/health/liveness
    periodSeconds: 2
    failureThreshold: 30
  # readiness y liveness siguen el mismo patrón

resources:                       # se inserta completo con toYaml en el Deployment
  requests: {cpu: 100m, memory: 256Mi}
  limits: {cpu: "1", memory: 512Mi}
```

:::tip Regla
Si una plantilla usa `.Values.x.y`, esa clave debe existir en `values.yaml`. Es el contrato del chart.
:::

## values-dev.yaml (uno por ambiente)

**Responsabilidad:** declarar **solo** las diferencias de ese ambiente. Todo lo demás se hereda de `values.yaml`. Se pasa con `-f`.

```yaml
app:
  host: kube-dev      # sobreescribe app.host
  name: kube.dev      # sobreescribe app.name
```

## templates/deployment.yaml

**Responsabilidad:** definir los Pods: qué imagen, cuántas réplicas, con qué configuración, probes y resources. Es la plantilla más grande.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}                 # nombre del release (java-basic-api)
spec:
  replicas: {{ .Values.replicaCount }}      # número tal cual, sin comillas
  selector:
    matchLabels:
      app: {{ .Release.Name }}              # debe coincidir con los labels del Pod y con el Service
  template:
    metadata:
      labels:
        app: {{ .Release.Name }}
    spec:
      containers:
        - name: {{ .Release.Name }}
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"   # se arma con dos valores
          envFrom:
            - configMapRef:
                name: {{ .Release.Name }}-config      # el ConfigMap de configmap.yaml
          startupProbe:
            httpGet:
              path: {{ .Values.probes.startup.path }}
              port: {{ .Values.service.targetPort }}   # un solo puerto definido en values
          resources:
            {{- toYaml .Values.resources | nindent 12 }}   # inserta el bloque completo indentado
```

## templates/service.yaml

**Responsabilidad:** dar una dirección y DNS estables a los Pods y repartir el tráfico entre ellos.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: {{ .Release.Name }}                 # DNS interno: http://java-basic-api
spec:
  selector:
    app: {{ .Release.Name }}                # elige los Pods por label
  ports:
    - port: {{ .Values.service.port }}              # el puerto que expone el Service (80)
      targetPort: {{ .Values.service.targetPort }}  # el del contenedor (8080)
```

## templates/configmap.yaml

**Responsabilidad:** convertir los valores del ambiente en variables de entorno del contenedor (vía `envFrom` del Deployment). Es la pieza que hace distinto a cada ambiente.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: {{ .Release.Name }}-config          # el Deployment lo referencia con este nombre
data:
  APP_HOST: {{ .Values.app.host | quote }}  # quote: fuerza comillas para que YAML no reinterprete el valor
  APP_NAME: {{ .Values.app.name | quote }}
```

## Objetos de Helm disponibles en las plantillas

| Expresión | Contenido | Ejemplo |
|---|---|---|
| `.Values.*` | Valores fusionados | `.Values.image.tag` → `0.0.3` |
| `.Release.Name` | Nombre dado en `helm install` | `java-basic-api` |
| `.Release.Namespace` | Namespace del `-n` | `dev` |
| `.Chart.Name` / `.Chart.Version` / `.Chart.AppVersion` | Datos de `Chart.yaml` | `0.1.0` |

## Archivos opcionales que verás en otros charts

No existen en el chart de `java-basic-api`, pero `helm create` los genera.

| Archivo | Responsabilidad |
|---|---|
| `templates/_helpers.tpl` | Fragmentos reutilizables (nombres, labels comunes). El prefijo `_` evita que se renderice como manifiesto. |
| `templates/NOTES.txt` | Texto que se muestra tras `helm install` (cómo acceder a la app). |
| `templates/tests/` | Pods de prueba que se ejecutan con `helm test`. |
| `templates/ingress.yaml`, `hpa.yaml` | Ingress y autoescalado, normalmente activables con un valor `enabled`. |
| `.helmignore` | Archivos que no entran al empaquetar el chart (como `.gitignore`). |
| `charts/` | Dependencias (subcharts) descargadas. |
| `values.schema.json` | Esquema JSON que valida los valores antes de renderizar. |
