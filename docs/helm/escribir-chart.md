---
title: Escribir un chart
description: Convertir manifiestos de Kubernetes en plantillas de Helm y verificar que son equivalentes
tags: [helm, chart, values, templates, migracion]
---

Pasos que seguimos para pasar `k8s/app/*.yaml` a un chart sin cambiar el resultado.

### Plantilla mínima de Chart.yaml

`version` es del chart; `appVersion` es la versión de la app (aquí, el tag de la imagen).

```yaml
apiVersion: v2
name: java-basic-api
description: API reactiva base (Spring Boot, WebFlux)
type: application
version: 0.1.0
appVersion: "0.0.3"
```

### Leer un valor en una plantilla

El valor sale de `values.yaml`. El punto inicial es la raíz de los valores.

```yaml
replicas: {{ .Values.replicaCount }}
```

### Armar un string con varios valores

```yaml
image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
```

### Forzar comillas en un valor de texto

Importante para valores que YAML podría interpretar como número o booleano, o que contienen puntos como `kube.dev`.

```yaml
APP_NAME: {{ .Values.app.name | quote }}
```

### Insertar un bloque completo de values

`toYaml` convierte el bloque a YAML y `nindent 12` lo indenta 12 espacios con salto de línea previo. Evita parametrizar cada campo de `resources`.

```yaml
resources:
  {{- toYaml .Values.resources | nindent 12 }}
```

### Usar el nombre del release en los objetos

`.Release.Name` es el primer argumento de `helm install` o `helm template`. Si el release se llama `java-basic-api`, los objetos conservan los mismos nombres que tenían con `kubectl apply` (el Service sigue resuelto por DNS como `java-basic-api`).

```yaml
metadata:
  name: {{ .Release.Name }}
spec:
  selector:
    app: {{ .Release.Name }}
```

### Verificar que el chart equivale a los manifiestos originales

Compara como YAML (no como texto, por el orden de claves y el espaciado). Si imprime `IGUAL`, la migración no cambió nada.

```bash
python3 - <<'PY'
import subprocess, yaml
for f in ["deployment", "service"]:
    r = yaml.safe_load(subprocess.check_output(
        ["helm", "template", "java-basic-api", "helm/java-basic-api", "-s", f"templates/{f}.yaml"]))
    o = yaml.safe_load(open(f"k8s/app/{f}.yaml"))
    print(f, "IGUAL" if r == o else "DIFERENTE")
PY
```

### Probar que un valor se aplica

```bash
helm template java-basic-api helm/java-basic-api --set replicaCount=3,image.tag=0.0.4 | grep -E "replicas|image:"
```
