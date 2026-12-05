---
title: Ejemplo con kubectl
description: Manifiestos completos de java-basic-api desplegados con kubectl apply, sin Helm
tags: [kubernetes, kubectl, deployment, service, configmap, namespace, ejemplo]
---

Los manifiestos reales de `java-basic-api` antes de migrar a Helm. Sirven de referencia para cualquier app: un Deployment y un Service **compartidos** (sin namespace) y un archivo por ambiente con el Namespace y el ConfigMap.

```text
k8s/
├── app/
│   ├── deployment.yaml
│   └── service.yaml
└── envs/
    ├── dev.yaml
    ├── qa.yaml
    └── prod.yaml
```

## Archivos compartidos

### Deployment

Imagen local con `IfNotPresent`, config por `envFrom`, las tres probes y resources. Detalle de cada pieza en [Probes y recursos](../kubernetes/probes-recursos.mdx).

```yaml title="k8s/app/deployment.yaml"
apiVersion: apps/v1
kind: Deployment
metadata:
  name: java-basic-api
spec:
  replicas: 1
  selector:
    matchLabels:
      app: java-basic-api
  template:
    metadata:
      labels:
        app: java-basic-api
    spec:
      containers:
        - name: java-basic-api
          image: java-basic-api:0.0.3
          imagePullPolicy: IfNotPresent
          ports:
            - containerPort: 8080
          envFrom:
            - configMapRef:
                name: java-basic-api-config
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
          resources:
            requests:
              cpu: 100m
              memory: 256Mi
            limits:
              cpu: "1"
              memory: 512Mi
```

### Service

El `selector` debe coincidir con los labels del Pod. `port` es el del Service; `targetPort`, el del contenedor.

```yaml title="k8s/app/service.yaml"
apiVersion: v1
kind: Service
metadata:
  name: java-basic-api
spec:
  selector:
    app: java-basic-api
  ports:
    - port: 80
      targetPort: 8080
```

## Un archivo por ambiente

### Namespace y ConfigMap de dev

Los de qa y prod son iguales cambiando `name`, `namespace` y los valores (`kube-qa` / `kube.qa`, `kube-prod` / `kube.prod`). El ConfigMap se llama igual que el que referencia el Deployment en `envFrom`.

```yaml title="k8s/envs/dev.yaml"
apiVersion: v1
kind: Namespace
metadata:
  name: dev
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: java-basic-api-config
  namespace: dev
data:
  APP_HOST: kube-dev
  APP_NAME: kube.dev
```

## Aplicar

El orden importa: primero el ambiente, luego la app. El namespace se elige con `-n`, porque los manifiestos compartidos no lo llevan.

```bash
kubectl --context docker-desktop apply -f k8s/envs/dev.yaml
```

```bash
kubectl --context docker-desktop apply -n dev -f k8s/app/
```

## Limitaciones que motivaron migrar a Helm

- Un archivo por ambiente: una clave nueva obliga a editar todos.
- El tag de la imagen está escrito en el YAML.
- No hay historial de versiones ni rollback del conjunto.

Ver [Helm vs kubectl apply](../helm/helm-vs-kubectl.mdx) y el [mismo ejemplo con Helm](helm-chart.md).
