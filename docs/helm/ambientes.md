---
title: Ambientes
description: Un values por ambiente, instalación con create-namespace y validación con dry-run
tags: [helm, values, ambientes, namespace, dry-run, install]
---

Un solo chart y un archivo de valores pequeño por ambiente, en lugar de copiar manifiestos completos.

### Archivo de valores por ambiente

Solo lleva lo que cambia. Todo lo demás sale de `values.yaml`.

```yaml
# values-dev.yaml
app:
  host: kube-dev
  name: kube.dev
```

### Renderizar un ambiente

`-f` sobreescribe los valores por defecto con los del archivo.

```bash
helm template java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml
```

### Validar contra el cluster sin instalar

`--dry-run=server` hace que el API server valide los objetos, pero no crea nada. Detecta errores que `helm template` no ve (campos inválidos, namespace con conflictos).

```bash
helm install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop --dry-run=server
```

### Instalar un ambiente creando el namespace

`--create-namespace` crea el namespace si no existe, así que el chart no necesita un objeto `Namespace`. El nombre del release (`java-basic-api`) es el que usan los objetos.

```bash
helm install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop
```

### Instalar o actualizar con el mismo comando

`upgrade --install` instala si no existe el release y actualiza si ya existe: el comando idempotente para el día a día.

```bash
helm upgrade --install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop
```

### Verificar que un ambiente equivale al ConfigMap original

Al migrar desde `k8s/envs/`, compara el ConfigMap renderizado con el original como YAML.

```bash
python3 - <<'PY'
import subprocess, yaml
for e in ["dev", "qa", "prod"]:
    r = yaml.safe_load(subprocess.check_output(
        ["helm", "template", "java-basic-api", "helm/java-basic-api", "-s", "templates/configmap.yaml",
         "-f", f"helm/java-basic-api/values-{e}.yaml"]))
    o = [d for d in yaml.safe_load_all(open(f"k8s/envs/{e}.yaml")) if d["kind"] == "ConfigMap"][0]
    o["metadata"].pop("namespace")
    print(e, "IGUAL" if r == o else "DIFERENTE")
PY
```
