import type {Cmd} from '../types';

export const helmCommands: Cmd[] = [
  {
    "id": "helm-version",
    "short": "helm version",
    "title": "Ver la versión de Helm",
    "description": "Comprueba que Helm está instalado y qué versión usas.",
    "command": "helm version --short",
    "page": "/helm/comandos-base#helm-version",
    "parts": [
      {
        "token": "helm version",
        "meaning": "Muestra la versión del cliente de Helm."
      },
      {
        "token": "--short",
        "meaning": "Formato corto: solo el número de versión."
      }
    ]
  },
  {
    "id": "helm-create",
    "short": "helm create",
    "title": "Crear el esqueleto de un chart",
    "description": "Genera una carpeta con la estructura estándar y plantillas de ejemplo (Deployment, Service, Ingress, HPA…). Sirve para ver cómo es un chart; el nuestro se escribe a la medida.",
    "command": "helm create demo",
    "page": "/helm/comandos-base#helm-create",
    "parts": [
      {
        "token": "helm create",
        "meaning": "Crea un chart nuevo con archivos de ejemplo."
      },
      {
        "token": "demo",
        "meaning": "Nombre del chart y de la carpeta que se crea.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-lint",
    "short": "helm lint",
    "title": "Validar un chart",
    "description": "Revisa la estructura y la sintaxis de las plantillas. Los `[INFO]` (como \"icon is recommended\") son sugerencias, no errores; el resultado importante es `0 chart(s) failed`.",
    "command": "helm lint demo",
    "page": "/helm/comandos-base#helm-lint",
    "parts": [
      {
        "token": "helm lint",
        "meaning": "Analiza un chart en busca de errores y malas prácticas, sin conectarse al cluster."
      },
      {
        "token": "demo",
        "meaning": "Carpeta del chart a validar.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-template",
    "short": "helm template",
    "title": "Renderizar las plantillas sin instalar",
    "description": "Imprime los manifiestos finales. El primer argumento es el **nombre del release**, que Helm usa como prefijo en los nombres de los objetos (`mi-release-demo`).",
    "command": "helm template mi-release demo",
    "page": "/helm/comandos-base#helm-template",
    "parts": [
      {
        "token": "helm template",
        "meaning": "Renderiza las plantillas a YAML y lo imprime. No toca el cluster."
      },
      {
        "token": "mi-release",
        "meaning": "Nombre del release (inventado: no se instala nada).",
        "variable": true
      },
      {
        "token": "demo",
        "meaning": "Carpeta del chart.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-template-set",
    "short": "template --set",
    "title": "Renderizar con un valor sobreescrito",
    "description": "`--set` cambia un valor de `values.yaml` solo para este comando.",
    "command": "helm template mi-release demo --set replicaCount=3",
    "page": "/helm/comandos-base#helm-template-set",
    "parts": [
      {
        "token": "helm template mi-release demo",
        "meaning": "Renderiza el chart `demo` con el nombre de release `mi-release`."
      },
      {
        "token": "--set replicaCount=3",
        "meaning": "Sobreescribe un valor con formato `clave=valor`. Las claves anidadas usan puntos: `image.tag=0.0.4`.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-template-values",
    "short": "template -f",
    "title": "Renderizar con un archivo de valores",
    "description": "Los valores del archivo sobreescriben a los de `values.yaml`. Así se separan los ambientes.",
    "command": "helm template mi-release demo -f values-dev.yaml",
    "page": "/helm/comandos-base#helm-template-values",
    "parts": [
      {
        "token": "helm template mi-release demo",
        "meaning": "Renderiza el chart `demo` con el nombre de release `mi-release`."
      },
      {
        "token": "-f values-dev.yaml",
        "meaning": "Archivo de valores que se fusiona sobre `values.yaml` (el último gana).",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-template-show-only",
    "short": "template -s",
    "title": "Renderizar un solo archivo del chart",
    "description": "`-s` (`--show-only`) limita la salida a una plantilla.",
    "command": "helm template mi-release demo -s templates/service.yaml",
    "page": "/helm/comandos-base#helm-template-show-only",
    "parts": [
      {
        "token": "helm template mi-release demo",
        "meaning": "Renderiza el chart."
      },
      {
        "token": "-s templates/service.yaml",
        "meaning": "Solo muestra el resultado de esa plantilla (`--show-only`).",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-template-diff",
    "short": "template | diff",
    "title": "Comparar lo renderizado con un manifiesto existente",
    "description": "Útil al migrar de `kubectl apply` a Helm: el objetivo es que la diferencia sea vacía o solo labels.",
    "command": "helm template mi-release demo -s templates/deployment.yaml | diff - k8s/app/deployment.yaml",
    "page": "/helm/comandos-base#helm-template-diff",
    "parts": [
      {
        "token": "helm template mi-release demo -s templates/deployment.yaml",
        "meaning": "Renderiza solo la plantilla del Deployment."
      },
      {
        "token": "|",
        "meaning": "Pasa la salida al siguiente comando."
      },
      {
        "token": "diff",
        "meaning": "Compara dos archivos línea por línea."
      },
      {
        "token": "-",
        "meaning": "Primer archivo: la entrada estándar, es decir, lo que Helm renderizó."
      },
      {
        "token": "k8s/app/deployment.yaml",
        "meaning": "Segundo archivo: el manifiesto original contra el que comparar.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-list-all",
    "short": "helm list -A",
    "title": "Ver los releases instalados",
    "description": "Con `-A` incluye todos los namespaces. Vacío = Helm todavía no ha instalado nada en el cluster. La columna `APP VERSION` sale de `Chart.yaml`, no del tag de la imagen.",
    "command": "helm list -A --kube-context docker-desktop",
    "page": "/helm/comandos-base#helm-list-all",
    "parts": [
      {
        "token": "helm list",
        "meaning": "Lista los releases instalados."
      },
      {
        "token": "-A",
        "meaning": "Todos los namespaces (`--all-namespaces`)."
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "helm-template-env",
    "short": "template -f env",
    "title": "Renderizar un ambiente",
    "description": "`-f` sobreescribe los valores por defecto con los del archivo del ambiente.",
    "command": "helm template java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml",
    "page": "/helm/ambientes#helm-template-env",
    "parts": [
      {
        "token": "helm template",
        "meaning": "Renderiza las plantillas a YAML sin instalar."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-install-dry-run",
    "short": "install dry-run",
    "title": "Validar contra el cluster sin instalar",
    "description": "`--dry-run=server` hace que el API server valide los objetos, pero no crea nada. Detecta errores que `helm template` no ve (campos inválidos, namespace con conflictos).",
    "command": "helm install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop --dry-run=server",
    "page": "/helm/ambientes#helm-install-dry-run",
    "parts": [
      {
        "token": "helm install",
        "meaning": "Instala un chart como un release nuevo."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--create-namespace",
        "meaning": "Crea el namespace si no existe, así el chart no necesita un objeto `Namespace`."
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--dry-run=server",
        "meaning": "Simula la instalación: Helm renderiza y el API server valida, pero no se crea ningún objeto ni release."
      }
    ]
  },
  {
    "id": "helm-install",
    "short": "helm install",
    "title": "Instalar un ambiente creando el namespace",
    "description": "`--create-namespace` crea el namespace si no existe, así que el chart no necesita un objeto `Namespace`. El nombre del release (`java-basic-api`) es el que usan los objetos. Falla si el release ya existe.",
    "command": "helm install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop",
    "page": "/helm/ambientes#helm-install",
    "parts": [
      {
        "token": "helm install",
        "meaning": "Instala un chart como un release nuevo."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--create-namespace",
        "meaning": "Crea el namespace si no existe, así el chart no necesita un objeto `Namespace`."
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "helm-upgrade-install",
    "short": "upgrade+install",
    "title": "Instalar o actualizar con el mismo comando",
    "description": "`upgrade --install` instala si no existe el release y actualiza si ya existe: el comando idempotente para el día a día.",
    "command": "helm upgrade --install java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --create-namespace --kube-context docker-desktop --wait",
    "page": "/helm/ambientes#helm-upgrade-install",
    "parts": [
      {
        "token": "helm upgrade",
        "meaning": "Actualiza un release a una nueva revisión."
      },
      {
        "token": "--install",
        "meaning": "Si el release no existe, lo instala en lugar de fallar."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--create-namespace",
        "meaning": "Crea el namespace si no existe, así el chart no necesita un objeto `Namespace`."
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--wait",
        "meaning": "Espera a que los pods estén listos antes de dar el release por bueno."
      }
    ]
  },
  {
    "id": "helm-status",
    "short": "helm status",
    "title": "Ver el estado de un release",
    "description": "Muestra el estado, la revisión actual y las notas del release.",
    "command": "helm status java-basic-api -n dev --kube-context docker-desktop",
    "page": "/helm/ciclo-de-vida#helm-status",
    "parts": [
      {
        "token": "helm status",
        "meaning": "Muestra el estado de un release."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "helm-get-values",
    "short": "helm get values",
    "title": "Ver los valores con los que se instaló",
    "description": "Solo muestra lo que se sobreescribió (`-f` y `--set`). Con `--all` incluye también los defaults del chart.",
    "command": "helm get values java-basic-api -n dev --kube-context docker-desktop",
    "page": "/helm/ciclo-de-vida#helm-get-values",
    "parts": [
      {
        "token": "helm get values",
        "meaning": "Muestra los valores que se pasaron al instalar o actualizar."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "helm-upgrade-image",
    "short": "upgrade --set",
    "title": "Actualizar la imagen de un release",
    "description": "`--wait` espera a que los pods estén listos y `--timeout` limita la espera. Si no se cumple, el upgrade queda `failed`.",
    "command": "helm upgrade java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml --set image.tag=0.0.2 -n dev --kube-context docker-desktop --wait --timeout 90s",
    "page": "/helm/ciclo-de-vida#helm-upgrade-image",
    "parts": [
      {
        "token": "helm upgrade",
        "meaning": "Actualiza un release a una nueva revisión."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      },
      {
        "token": "--set image.tag=0.0.2",
        "meaning": "Sobreescribe el tag de la imagen. Tiene prioridad sobre `-f`.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--wait",
        "meaning": "Espera a que los pods estén listos antes de dar el release por bueno."
      },
      {
        "token": "--timeout 90s",
        "meaning": "Tiempo máximo de `--wait` (por defecto 5 minutos). Si se agota, el upgrade queda `failed`.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-history",
    "short": "helm history",
    "title": "Ver el historial de revisiones",
    "description": "Muestra cada revisión con su estado (`deployed`, `superseded`, `failed`) y el motivo del fallo.",
    "command": "helm history java-basic-api -n dev --kube-context docker-desktop",
    "page": "/helm/ciclo-de-vida#helm-history",
    "parts": [
      {
        "token": "helm history",
        "meaning": "Lista las revisiones de un release."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "helm-rollback",
    "short": "helm rollback",
    "title": "Volver a una revisión anterior",
    "description": "El rollback **no borra** historial: crea una revisión nueva con el contenido de la elegida (por ejemplo \"Rollback to 2\" como revisión 4).",
    "command": "helm rollback java-basic-api 2 -n dev --kube-context docker-desktop --wait --timeout 90s",
    "page": "/helm/ciclo-de-vida#helm-rollback",
    "parts": [
      {
        "token": "helm rollback",
        "meaning": "Vuelve a una revisión anterior de un release."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "2",
        "meaning": "Número de revisión a restaurar (el de `helm history`).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--wait",
        "meaning": "Espera a que los pods estén listos antes de dar el release por bueno."
      },
      {
        "token": "--timeout 90s",
        "meaning": "Tiempo máximo de `--wait` (por defecto 5 minutos). Si se agota, el upgrade queda `failed`.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-upgrade-base",
    "short": "upgrade base",
    "title": "Volver a los valores base de un ambiente",
    "description": "Un `upgrade` sin `--set` descarta los overrides anteriores y regresa al `values.yaml` + `values-<ambiente>.yaml`.",
    "command": "helm upgrade java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --kube-context docker-desktop --wait --timeout 90s",
    "page": "/helm/ciclo-de-vida#helm-upgrade-base",
    "parts": [
      {
        "token": "helm upgrade",
        "meaning": "Actualiza un release."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--wait",
        "meaning": "Espera a que los pods estén listos antes de dar el release por bueno."
      },
      {
        "token": "--timeout 90s",
        "meaning": "Tiempo máximo de `--wait` (por defecto 5 minutos). Si se agota, el upgrade queda `failed`.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-uninstall",
    "short": "helm uninstall",
    "title": "Desinstalar un release",
    "description": "Borra los objetos del chart (Deployment, Service, ConfigMap) pero **no el namespace**, porque lo creó `--create-namespace`, no el chart. Si quieres borrarlo también, hazlo aparte.",
    "command": "helm uninstall java-basic-api -n dev --kube-context docker-desktop",
    "page": "/helm/ciclo-de-vida#helm-uninstall",
    "parts": [
      {
        "token": "helm uninstall",
        "meaning": "Elimina un release y los objetos que creó, y su historial de revisiones."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "helm-upgrade-dry-run-grep",
    "short": "upgrade dry-run",
    "title": "Ver qué cambiará, sin aplicar",
    "description": "`--dry-run=server` valida contra el cluster; el `grep` deja solo el ConfigMap, donde debe aparecer el valor nuevo.",
    "command": "helm upgrade java-basic-api helm/java-basic-api -f helm/java-basic-api/values-dev.yaml -n dev --kube-context docker-desktop --dry-run=server | grep -A4 \"kind: ConfigMap\"",
    "page": "/helm/receta-cambiar-config#helm-upgrade-dry-run-grep",
    "parts": [
      {
        "token": "helm upgrade",
        "meaning": "Actualiza un release (aquí, solo simulado)."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "helm/java-basic-api",
        "meaning": "Ruta de la carpeta del chart.",
        "variable": true
      },
      {
        "token": "-f helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo de valores del ambiente: sobreescribe los de `values.yaml`.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--dry-run=server",
        "meaning": "Renderiza y valida en el servidor, sin guardar nada."
      },
      {
        "token": "| grep -A4 \"kind: ConfigMap\"",
        "meaning": "Filtra la salida: muestra la línea con `kind: ConfigMap` y las 4 siguientes (`-A4` = after).",
        "variable": true
      }
    ]
  },
  {
    "id": "curl-hello",
    "short": "curl /hello",
    "title": "Comprobar con curl",
    "description": "Con el túnel al ambiente abierto, la respuesta muestra los valores que lee la app.",
    "command": "curl -s localhost:9081/hello",
    "page": "/helm/receta-cambiar-config#curl-hello",
    "parts": [
      {
        "token": "curl",
        "meaning": "Cliente HTTP de línea de comandos."
      },
      {
        "token": "-s",
        "meaning": "Modo silencioso: sin barra de progreso."
      },
      {
        "token": "localhost:9081/hello",
        "meaning": "Túnel local (9081 = dev) y ruta del endpoint.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-rollback-5",
    "short": "rollback 5",
    "title": "Volver a esa revisión",
    "description": "Restaura la revisión elegida (aquí la 5) creando una revisión nueva.",
    "command": "helm rollback java-basic-api 5 -n dev --kube-context docker-desktop --wait --timeout 90s",
    "page": "/helm/receta-rollback#helm-rollback-5",
    "parts": [
      {
        "token": "helm rollback",
        "meaning": "Vuelve a una revisión anterior."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del release: la instalación concreta. Los objetos del chart usan este nombre.",
        "variable": true
      },
      {
        "token": "5",
        "meaning": "Revisión buena a la que volver (la última `superseded` anterior al cambio).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      },
      {
        "token": "--wait",
        "meaning": "Espera a que los pods estén listos antes de dar el release por bueno."
      },
      {
        "token": "--timeout 90s",
        "meaning": "Tiempo máximo de `--wait` (por defecto 5 minutos). Si se agota, el upgrade queda `failed`.",
        "variable": true
      }
    ]
  },
  {
    "id": "git-revert",
    "short": "git revert",
    "title": "Revertir un cambio ya commiteado",
    "description": "Crea un commit nuevo que deshace el commit indicado, sin reescribir el historial.",
    "command": "git revert <commit>",
    "page": "/helm/receta-rollback#git-revert",
    "parts": [
      {
        "token": "git revert",
        "meaning": "Genera un commit que invierte los cambios de otro."
      },
      {
        "token": "<commit>",
        "meaning": "Hash del commit que quieres deshacer.",
        "variable": true
      }
    ]
  },
  {
    "id": "git-checkout-values",
    "short": "git checkout --",
    "title": "Descartar una edición sin commit",
    "description": "Restaura el archivo al contenido del último commit. Se pierden los cambios no guardados en él.",
    "command": "git checkout -- helm/java-basic-api/values-dev.yaml",
    "page": "/helm/receta-rollback#git-checkout-values",
    "parts": [
      {
        "token": "git checkout",
        "meaning": "Restaura archivos desde el repositorio."
      },
      {
        "token": "--",
        "meaning": "Separa las opciones de git de las rutas de archivo."
      },
      {
        "token": "helm/java-basic-api/values-dev.yaml",
        "meaning": "Archivo a restaurar.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-list-ns",
    "short": "helm list -n",
    "title": "Ver que no quedan releases",
    "description": "Debe salir vacío tras desinstalar.",
    "command": "helm list -n dev --kube-context docker-desktop",
    "page": "/helm/receta-desinstalar#helm-list-ns",
    "parts": [
      {
        "token": "helm list",
        "meaning": "Lista los releases."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      },
      {
        "token": "--kube-context docker-desktop",
        "meaning": "Fija el cluster (contexto de kubectl) con el que habla Helm, para no tocar otro por error."
      }
    ]
  },
  {
    "id": "kubectl-get-all-cm",
    "short": "get all,cm",
    "title": "Ver que no quedan objetos",
    "description": "Con la opción A debe salir vacío (salvo el ConfigMap `kube-root-ca.crt`, que Kubernetes crea en cada namespace).",
    "command": "kubectl --context docker-desktop get all,cm -n dev",
    "page": "/helm/receta-desinstalar#kubectl-get-all-cm",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando."
      },
      {
        "token": "get all,cm",
        "meaning": "Lista varios tipos a la vez, separados por coma: `all` (pods, Services, Deployments...) y `cm` (ConfigMaps, que `all` no incluye)."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace del release.",
        "variable": true
      }
    ]
  },
  {
    "id": "helm-template-grep",
    "short": "template | grep",
    "title": "Probar que un valor se aplica",
    "description": "Renderiza con valores sobreescritos y filtra las líneas relevantes para comprobar el efecto.",
    "command": "helm template java-basic-api helm/java-basic-api --set replicaCount=3,image.tag=0.0.4 | grep -E \"replicas|image:\"",
    "page": "/helm/escribir-chart#helm-template-grep",
    "parts": [
      {
        "token": "helm template java-basic-api helm/java-basic-api",
        "meaning": "Renderiza el chart con el nombre de release `java-basic-api`."
      },
      {
        "token": "--set replicaCount=3,image.tag=0.0.4",
        "meaning": "Varios valores a la vez, separados por comas.",
        "variable": true
      },
      {
        "token": "| grep -E \"replicas|image:\"",
        "meaning": "`-E` activa expresiones regulares extendidas; `replicas|image:` significa \"replicas **o** image:\". Muestra solo esas líneas.",
        "variable": true
      }
    ]
  }
];
