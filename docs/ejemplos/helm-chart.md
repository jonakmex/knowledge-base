---
title: Ejemplo con Helm
description: Chart completo de java-basic-api con Chart.yaml, values, plantillas y values por ambiente
tags: [helm, chart, values, templates, ejemplo, configmap, deployment, service]
---

El chart real de `java-basic-api`, equivalente al [ejemplo con kubectl](kubectl.md). Úsalo como base para otra app: cambia nombre, imagen y puertos.

```text
helm/java-basic-api/
├── Chart.yaml
├── values.yaml
├── values-dev.yaml
├── values-qa.yaml
├── values-prod.yaml
└── templates/
    ├── deployment.yaml
    ├── service.yaml
    └── configmap.yaml
```

| Archivo | Para qué |
|---|---|
| `Chart.yaml` | Identidad del chart: nombre, `version` del chart y `appVersion` de la app |
| `values.yaml` | Valores por defecto: imagen, réplicas, probes, resources |
| `values-<ambiente>.yaml` | Solo lo que cambia en ese ambiente |
| `templates/` | Manifiestos con huecos `{{ .Values... }}` que Helm rellena |

Para entender la responsabilidad de cada archivo con ejemplos comentados, ver [Anatomía de un chart](../helm/anatomia-chart.md).

## Metadatos y valores

### Chart.yaml

```yaml title="helm/java-basic-api/Chart.yaml"
apiVersion: v2
name: java-basic-api
description: API reactiva base (Spring Boot, WebFlux)
type: application
version: 0.1.0
appVersion: "0.0.3"
```

### values.yaml

Valores por defecto. Probes y resources son fijos para todos los ambientes. `app.host` y `app.name` son los que cada ambiente sobreescribe.

```yaml title="helm/java-basic-api/values.yaml"
replicaCount: 1

image:
  repository: java-basic-api
  tag: "0.0.3"
  pullPolicy: IfNotPresent

# Se inyectan como variables de entorno vía ConfigMap (APP_HOST, APP_NAME)
app:
  host: local
  name: local

service:
  port: 80
  targetPort: 8080

probes:
  startup:
    path: /actuator/health/liveness
    periodSeconds: 2
    timeoutSeconds: 3
    failureThreshold: 30
  readiness:
    path: /actuator/health/readiness
    periodSeconds: 5
    timeoutSeconds: 3
  liveness:
    path: /actuator/health/liveness
    periodSeconds: 10
    timeoutSeconds: 3
    failureThreshold: 3

resources:
  requests:
    cpu: 100m
    memory: 256Mi
  limits:
    cpu: "1"
    memory: 512Mi
```

### values por ambiente

Un archivo mínimo por ambiente; qa y prod son idénticos cambiando los valores.

```yaml title="helm/java-basic-api/values-dev.yaml"
app:
  host: kube-dev
  name: kube.dev
```

```yaml title="helm/java-basic-api/values-qa.yaml"
app:
  host: kube-qa
  name: kube.qa
```

```yaml title="helm/java-basic-api/values-prod.yaml"
app:
  host: kube-prod
  name: kube.prod
```

## Plantillas

### templates/deployment.yaml

`.Release.Name` da el nombre a todos los objetos; `toYaml | nindent 12` inserta el bloque de `resources` completo. Ver [Escribir un chart](../helm/escribir-chart.mdx).

```yaml title="helm/java-basic-api/templates/deployment.yaml"
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}
spec:
  replicas: {{ .Values.replicaCount }}
  selector:
    matchLabels:
      app: {{ .Release.Name }}
  template:
    metadata:
      labels:
        app: {{ .Release.Name }}
    spec:
      containers:
        - name: {{ .Release.Name }}
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
          imagePullPolicy: {{ .Values.image.pullPolicy }}
          ports:
            - containerPort: {{ .Values.service.targetPort }}
          envFrom:
            - configMapRef:
                name: {{ .Release.Name }}-config
          startupProbe:
            httpGet:
              path: {{ .Values.probes.startup.path }}
              port: {{ .Values.service.targetPort }}
            periodSeconds: {{ .Values.probes.startup.periodSeconds }}
            timeoutSeconds: {{ .Values.probes.startup.timeoutSeconds }}
            failureThreshold: {{ .Values.probes.startup.failureThreshold }}
          readinessProbe:
            httpGet:
              path: {{ .Values.probes.readiness.path }}
              port: {{ .Values.service.targetPort }}
            periodSeconds: {{ .Values.probes.readiness.periodSeconds }}
            timeoutSeconds: {{ .Values.probes.readiness.timeoutSeconds }}
          livenessProbe:
            httpGet:
              path: {{ .Values.probes.liveness.path }}
              port: {{ .Values.service.targetPort }}
            periodSeconds: {{ .Values.probes.liveness.periodSeconds }}
            timeoutSeconds: {{ .Values.probes.liveness.timeoutSeconds }}
            failureThreshold: {{ .Values.probes.liveness.failureThreshold }}
          resources:
            {{- toYaml .Values.resources | nindent 12 }}
```

### templates/service.yaml

```yaml title="helm/java-basic-api/templates/service.yaml"
apiVersion: v1
kind: Service
metadata:
  name: {{ .Release.Name }}
spec:
  selector:
    app: {{ .Release.Name }}
  ports:
    - port: {{ .Values.service.port }}
      targetPort: {{ .Values.service.targetPort }}
```

### templates/configmap.yaml

`quote` fuerza comillas, necesario con valores como `kube.dev`.

```yaml title="helm/java-basic-api/templates/configmap.yaml"
apiVersion: v1
kind: ConfigMap
metadata:
  name: {{ .Release.Name }}-config
data:
  APP_HOST: {{ .Values.app.host | quote }}
  APP_NAME: {{ .Values.app.name | quote }}
```

## Instalar

El release debe llamarse `java-basic-api` porque los objetos usan `.Release.Name`. `--create-namespace` reemplaza al archivo de Namespace.

```bash
helm upgrade --install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop --wait
```

## Adaptarlo a otra app

1. Copia la carpeta y renombra `name` en `Chart.yaml`.
2. En `values.yaml` cambia `image.repository`, `image.tag`, puertos y probes.
3. Revisa que `app.*` y el ConfigMap reflejen las variables que lee tu app.
4. Valida con `helm lint` y `helm template` antes de instalar.

Más sobre los pasos: [Ambientes](../helm/ambientes.mdx) y [Ciclo de vida](../helm/ciclo-de-vida.mdx).
