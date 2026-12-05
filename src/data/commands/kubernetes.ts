import type {Cmd} from '../types';

export const kubernetesCommands: Cmd[] = [
  {
    "id": "kubectl-config-get-contexts",
    "short": "get-contexts",
    "title": "Listar contextos disponibles",
    "description": "Muestra los clusters configurados en tu `kubeconfig`. El marcado con `*` es el contexto activo.",
    "command": "kubectl config get-contexts",
    "page": "/kubernetes/contexto#kubectl-config-get-contexts",
    "parts": [
      {
        "token": "kubectl config get-contexts",
        "meaning": "Lista los contextos (cluster + usuario + namespace) de tu `~/.kube/config`."
      }
    ]
  },
  {
    "id": "shell-alias-k",
    "short": "alias k=...",
    "title": "Definir un alias con el contexto fijo",
    "description": "Atajo que ya lleva el contexto, para escribir `k get pods` en lugar del comando largo. Dura lo que la sesión de la terminal; para dejarlo fijo, agrégalo a `~/.zshrc`.",
    "command": "alias k='kubectl --context docker-desktop'",
    "page": "/kubernetes/contexto#shell-alias-k",
    "parts": [
      {
        "token": "alias k=",
        "meaning": "Define un atajo de shell llamado `k`."
      },
      {
        "token": "'kubectl --context docker-desktop'",
        "meaning": "Lo que se ejecuta cuando escribes `k`: kubectl con el contexto fijado.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-use-context",
    "short": "use-context",
    "title": "Cambiar el contexto activo",
    "description": "Afecta a **todos** los comandos siguientes, en cualquier terminal. Preferible pasar `--context` en cada comando.",
    "command": "kubectl config use-context docker-desktop",
    "page": "/kubernetes/contexto#kubectl-use-context",
    "parts": [
      {
        "token": "kubectl config use-context",
        "meaning": "Cambia el contexto activo de forma global."
      },
      {
        "token": "docker-desktop",
        "meaning": "Nombre del contexto al que cambiar (el de `get-contexts`).",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-api-resources",
    "short": "api-resources",
    "title": "Listar los tipos de objeto de tu cluster",
    "description": "Varían según lo que tengas instalado (los CRDs de operadores aparecen aquí).",
    "command": "kubectl api-resources",
    "page": "/kubernetes#kubectl-api-resources",
    "parts": [
      {
        "token": "kubectl api-resources",
        "meaning": "Lista todos los tipos de objeto que acepta el API server, con su nombre corto, grupo y si viven en un namespace."
      }
    ]
  },
  {
    "id": "kubectl-explain",
    "short": "explain",
    "title": "Ver la documentación de cualquier campo",
    "description": "Documentación del esquema de un objeto, directamente desde la terminal.",
    "command": "kubectl explain deployment.spec",
    "page": "/kubernetes#kubectl-explain",
    "parts": [
      {
        "token": "kubectl explain",
        "meaning": "Muestra la documentación de un recurso o de uno de sus campos."
      },
      {
        "token": "deployment.spec",
        "meaning": "Ruta del campo con formato `recurso.campo.subcampo`. Puedes profundizar, por ejemplo `deployment.spec.template.spec.containers`.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-apply-env",
    "short": "apply -f envs",
    "title": "Crear un ambiente (namespace + ConfigMap)",
    "description": "Aplica el archivo del ambiente. Para qa y prod cambia el archivo (`envs/qa.yaml`, `envs/prod.yaml`).",
    "command": "kubectl --context docker-desktop apply -f envs/dev.yaml",
    "page": "/kubernetes/desplegar#kubectl-apply-env",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "apply",
        "meaning": "Crea o actualiza los objetos descritos en un manifiesto (declarativo: si ya existen, los ajusta)."
      },
      {
        "token": "-f envs/dev.yaml",
        "meaning": "Archivo que contiene los objetos (aquí Namespace y ConfigMap del ambiente).",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-apply-app",
    "short": "apply -n -f app/",
    "title": "Desplegar la app en un ambiente",
    "description": "El `-n` decide en qué namespace cae el Deployment y el Service, porque esos manifiestos no llevan namespace. Para qa y prod cambia `-n`.",
    "command": "kubectl --context docker-desktop apply -n dev -f app/",
    "page": "/kubernetes/desplegar#kubectl-apply-app",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "apply",
        "meaning": "Crea o actualiza los objetos descritos en los manifiestos."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "-f app/",
        "meaning": "Carpeta con los manifiestos: aplica todos los YAML que contiene.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-rollout-status",
    "short": "rollout status",
    "title": "Esperar a que el despliegue esté listo",
    "description": "Bloquea la terminal hasta que todos los pods nuevos estén disponibles. Termina con error si el despliegue no avanza.",
    "command": "kubectl --context docker-desktop rollout status deploy/java-basic-api -n dev",
    "page": "/kubernetes/desplegar#kubectl-rollout-status",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "rollout status",
        "meaning": "Sigue el avance de un despliegue y espera a que termine."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-apply-dry-run",
    "short": "apply --dry-run",
    "title": "Validar un manifiesto sin aplicarlo",
    "description": "El API server valida el manifiesto como si lo aplicara, pero no guarda nada.",
    "command": "kubectl apply --dry-run=server -f archivo.yaml",
    "page": "/kubernetes/desplegar#kubectl-apply-dry-run",
    "parts": [
      {
        "token": "kubectl apply",
        "meaning": "Aplica un manifiesto."
      },
      {
        "token": "--dry-run=server",
        "meaning": "Simula la operación en el servidor: detecta campos inválidos y conflictos reales sin cambiar nada. Con `client` solo valida localmente."
      },
      {
        "token": "-f archivo.yaml",
        "meaning": "Manifiesto a validar.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-diff",
    "short": "diff",
    "title": "Ver qué cambiaría un apply",
    "description": "Compara el archivo con lo que hay en el cluster. No cambia nada. Sale con código 1 si hay diferencias.",
    "command": "kubectl diff -f archivo.yaml",
    "page": "/kubernetes/desplegar#kubectl-diff",
    "parts": [
      {
        "token": "kubectl diff",
        "meaning": "Muestra la diferencia entre un manifiesto y el estado actual del cluster."
      },
      {
        "token": "-f archivo.yaml",
        "meaning": "Manifiesto a comparar.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-rollout-restart",
    "short": "rollout restart",
    "title": "Reiniciar para que el pod lea un ConfigMap modificado",
    "description": "Cambiar un ConfigMap **no reinicia** los pods: las variables se leen al arrancar. Este comando los reinicia de forma gradual.",
    "command": "kubectl --context docker-desktop rollout restart deploy/java-basic-api -n dev",
    "page": "/kubernetes/desplegar#kubectl-rollout-restart",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "rollout restart",
        "meaning": "Reinicia los pods del Deployment uno a uno (rolling), sin cortar el servicio."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-scale",
    "short": "scale",
    "title": "Escalar réplicas",
    "description": "Comando imperativo: el YAML sigue diciendo el número original, y un `apply` posterior lo devuelve a ese valor.",
    "command": "kubectl --context docker-desktop scale deploy/java-basic-api -n dev --replicas=2",
    "page": "/kubernetes/desplegar#kubectl-scale",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "scale",
        "meaning": "Cambia el número de réplicas de un Deployment."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "--replicas=2",
        "meaning": "Número de réplicas deseado.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-set-env",
    "short": "set env",
    "title": "Definir una variable de entorno en caliente",
    "description": "Modifica el Deployment, así que **reinicia los pods**. Sirve para pruebas; el cambio no queda en tus archivos.",
    "command": "kubectl --context docker-desktop set env deploy/java-basic-api -n dev JAVA_TOOL_OPTIONS=-Dreactor.netty.http.server.accessLogEnabled=true",
    "page": "/kubernetes/desplegar#kubectl-set-env",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "set env",
        "meaning": "Define variables de entorno en la plantilla de pod de un Deployment."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "JAVA_TOOL_OPTIONS=-Dreactor.netty.http.server.accessLogEnabled=true",
        "meaning": "Variable y valor con formato `NOMBRE=valor`. Aquí activa el access log de Reactor Netty.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-unset-env",
    "short": "set env KEY-",
    "title": "Quitar una variable de entorno",
    "description": "Con un `-` al final del nombre se elimina la variable. También reinicia los pods.",
    "command": "kubectl --context docker-desktop set env deploy/java-basic-api -n dev JAVA_TOOL_OPTIONS-",
    "page": "/kubernetes/desplegar#kubectl-unset-env",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "set env",
        "meaning": "Modifica variables de entorno de un Deployment."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "JAVA_TOOL_OPTIONS-",
        "meaning": "El `-` final significa eliminar esa variable.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-delete-namespace",
    "short": "delete namespace",
    "title": "Borrar un ambiente completo",
    "description": "Elimina todo lo que contiene el namespace: Deployment, pods, Service y ConfigMap. Con releases de Helm, ver la diferencia con `helm uninstall` en Helm → Ciclo de vida.",
    "command": "kubectl --context docker-desktop delete namespace dev",
    "page": "/kubernetes/desplegar#kubectl-delete-namespace",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "delete namespace",
        "meaning": "Borra el namespace y, en cascada, todos los objetos que contiene. No se puede deshacer."
      },
      {
        "token": "dev",
        "meaning": "Nombre del namespace a borrar.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-delete-namespaces",
    "short": "delete ns x3",
    "title": "Borrar los tres ambientes",
    "description": "`delete namespace` acepta varios nombres a la vez.",
    "command": "kubectl --context docker-desktop delete namespace dev qa prod",
    "page": "/kubernetes/desplegar#kubectl-delete-namespaces",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "delete namespace",
        "meaning": "Borra los namespaces indicados y todo su contenido."
      },
      {
        "token": "dev qa prod",
        "meaning": "Lista de namespaces, separados por espacios.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-get-namespace",
    "short": "get namespace",
    "title": "Comprobar que el namespace ya no existe",
    "description": "Debe responder `NotFound`.",
    "command": "kubectl --context docker-desktop get namespace dev",
    "page": "/kubernetes/desplegar#kubectl-get-namespace",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get namespace",
        "meaning": "Consulta un namespace; si no existe, responde `NotFound`."
      },
      {
        "token": "dev",
        "meaning": "Nombre del namespace.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-get-pods",
    "short": "get pods",
    "title": "Ver los pods de un ambiente",
    "description": "Muestra nombre, estado (`READY`, `STATUS`), reinicios y edad de cada pod.",
    "command": "kubectl --context docker-desktop get pods -n dev",
    "page": "/kubernetes/inspeccionar#kubectl-get-pods",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get pods",
        "meaning": "Lista los pods."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-get-all",
    "short": "get all",
    "title": "Ver todo lo que hay en un namespace",
    "description": "Muestra pods, Services, Deployments y ReplicaSets. **No** incluye ConfigMaps ni Secrets, pese al nombre.",
    "command": "kubectl --context docker-desktop get all -n dev",
    "page": "/kubernetes/inspeccionar#kubectl-get-all",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get all",
        "meaning": "Lista los tipos de objeto más comunes del namespace."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-get-pods-all",
    "short": "get pods -A",
    "title": "Ver los pods de la app en todos los ambientes",
    "description": "Lista los pods de todos los namespaces y filtra por el nombre de la app.",
    "command": "kubectl --context docker-desktop get pods -A | grep java-basic-api",
    "page": "/kubernetes/inspeccionar#kubectl-get-pods-all",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get pods",
        "meaning": "Lista los pods."
      },
      {
        "token": "-A",
        "meaning": "Todos los namespaces (`--all-namespaces`)."
      },
      {
        "token": "|",
        "meaning": "Pipe: pasa la salida al siguiente comando."
      },
      {
        "token": "grep java-basic-api",
        "meaning": "Conserva solo las líneas que contienen ese texto.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-get-pods-wide",
    "short": "get pods -o wide",
    "title": "Ver pods con su IP y nodo",
    "description": "La columna IP sirve para comparar con los endpoints del Service.",
    "command": "kubectl --context docker-desktop get pods -n dev -o wide",
    "page": "/kubernetes/inspeccionar#kubectl-get-pods-wide",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get pods",
        "meaning": "Lista los pods."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "-o wide",
        "meaning": "Formato de salida con columnas adicionales: IP del pod y nodo donde corre."
      }
    ]
  },
  {
    "id": "kubectl-describe-pod",
    "short": "describe pod",
    "title": "Detalle y eventos de un pod",
    "description": "Primer lugar donde mirar si algo falla: la sección **Events** del final explica por qué un pod no arranca o se reinicia.",
    "command": "kubectl --context docker-desktop describe pod <pod> -n dev",
    "page": "/kubernetes/inspeccionar#kubectl-describe-pod",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "describe pod",
        "meaning": "Muestra la configuración, el estado y los eventos recientes de un pod."
      },
      {
        "token": "<pod>",
        "meaning": "Nombre exacto del pod (cópialo de `get pods`).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-logs-follow",
    "short": "logs -f",
    "title": "Ver logs en vivo de un Deployment",
    "description": "Con varias réplicas, `deploy/...` toma los logs de **un solo** pod. Para ver todas, usa un selector de labels.",
    "command": "kubectl --context docker-desktop logs -f deploy/java-basic-api -n dev",
    "page": "/kubernetes/inspeccionar#kubectl-logs-follow",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "logs",
        "meaning": "Muestra la salida estándar de un contenedor."
      },
      {
        "token": "-f",
        "meaning": "Follow: sigue el log en vivo (como `tail -f`). `Ctrl+C` sale."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-logs-previous",
    "short": "logs --previous",
    "title": "Ver logs del contenedor anterior (tras un crash)",
    "description": "Si el contenedor se reinició (`CrashLoopBackOff`), el log actual está vacío; el que explica la causa es el del contenedor anterior.",
    "command": "kubectl --context docker-desktop logs <pod> -n dev --previous",
    "page": "/kubernetes/inspeccionar#kubectl-logs-previous",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "logs",
        "meaning": "Muestra la salida de un contenedor."
      },
      {
        "token": "<pod>",
        "meaning": "Nombre exacto del pod.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "--previous",
        "meaning": "Usa el log de la instancia anterior del contenedor, la que murió."
      }
    ]
  },
  {
    "id": "kubectl-logs-selector",
    "short": "logs -l --prefix",
    "title": "Ver logs de todas las réplicas con el nombre del pod",
    "description": "Útil con más de una réplica: cada línea indica de qué pod viene.",
    "command": "kubectl --context docker-desktop logs -n dev -l app=java-basic-api --prefix --since=1m",
    "page": "/kubernetes/inspeccionar#kubectl-logs-selector",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "logs",
        "meaning": "Muestra la salida de los contenedores."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "-l app=java-basic-api",
        "meaning": "Selector de labels: toma los pods que tengan esa etiqueta (todas las réplicas).",
        "variable": true
      },
      {
        "token": "--prefix",
        "meaning": "Antepone el nombre del pod y del contenedor a cada línea."
      },
      {
        "token": "--since=1m",
        "meaning": "Solo las líneas del último minuto.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-exec-sh",
    "short": "exec -it sh",
    "title": "Entrar a un pod",
    "description": "Abre una shell dentro del contenedor. Sale con `exit`.",
    "command": "kubectl --context docker-desktop exec -it <pod> -n dev -- sh",
    "page": "/kubernetes/inspeccionar#kubectl-exec-sh",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "exec",
        "meaning": "Ejecuta un comando dentro de un contenedor."
      },
      {
        "token": "-it",
        "meaning": "`-i` mantiene la entrada abierta y `-t` asigna una terminal: necesarios para una shell interactiva."
      },
      {
        "token": "<pod>",
        "meaning": "Nombre exacto del pod.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "--",
        "meaning": "Separa las opciones de kubectl del comando que se ejecuta dentro."
      },
      {
        "token": "sh",
        "meaning": "Comando a ejecutar: una shell.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-exec-env",
    "short": "exec env",
    "title": "Ver las variables de entorno de un pod",
    "description": "Comprueba qué valores recibió realmente el contenedor (por ejemplo los del ConfigMap).",
    "command": "kubectl --context docker-desktop exec <pod> -n dev -- env",
    "page": "/kubernetes/inspeccionar#kubectl-exec-env",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "exec",
        "meaning": "Ejecuta un comando dentro de un contenedor."
      },
      {
        "token": "<pod>",
        "meaning": "Nombre exacto del pod.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "--",
        "meaning": "Separa las opciones de kubectl del comando interno."
      },
      {
        "token": "env",
        "meaning": "Imprime las variables de entorno del proceso."
      }
    ]
  },
  {
    "id": "kubectl-get-endpointslices",
    "short": "endpointslices",
    "title": "Ver a qué pods apunta un Service",
    "description": "Si la lista de endpoints está vacía, el `selector` del Service no coincide con los labels de los pods.",
    "command": "kubectl --context docker-desktop get endpointslices -n dev -l kubernetes.io/service-name=java-basic-api",
    "page": "/kubernetes/inspeccionar#kubectl-get-endpointslices",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get endpointslices",
        "meaning": "Lista las IPs de los pods que hay detrás de un Service."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "-l kubernetes.io/service-name=java-basic-api",
        "meaning": "Selector de labels: Kubernetes etiqueta cada EndpointSlice con el nombre de su Service.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-port-forward",
    "short": "port-forward",
    "title": "Abrir un túnel a un Service",
    "description": "El Service es interno al cluster; el túnel lo expone en tu máquina. Queda corriendo en primer plano: déjalo en su propia terminal y ciérralo con `Ctrl+C`. Para qa usa `-n qa` y el puerto 9082; para prod, `-n prod` y 9083.",
    "command": "kubectl --context docker-desktop port-forward -n dev svc/java-basic-api 9081:80",
    "page": "/kubernetes/red#kubectl-port-forward",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "port-forward",
        "meaning": "Reenvía un puerto local hacia un pod o Service del cluster."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "svc/java-basic-api",
        "meaning": "Destino con formato `tipo/nombre`: el Service.",
        "variable": true
      },
      {
        "token": "9081:80",
        "meaning": "`puerto-local:puerto-del-Service`. Abres `localhost:9081` y llegas al puerto 80 del Service.",
        "variable": true
      }
    ]
  },
  {
    "id": "pgrep-port-forward",
    "short": "pgrep -fl",
    "title": "Ver qué túneles están abiertos",
    "description": "Lista los procesos `port-forward` en marcha, de cualquier proyecto o cluster.",
    "command": "pgrep -fl 'port-forward'",
    "page": "/kubernetes/red#pgrep-port-forward",
    "parts": [
      {
        "token": "pgrep",
        "meaning": "Busca procesos por patrón."
      },
      {
        "token": "-f",
        "meaning": "Busca en la línea de comando completa, no solo en el nombre del proceso."
      },
      {
        "token": "-l",
        "meaning": "Muestra también el comando, no solo el PID."
      },
      {
        "token": "'port-forward'",
        "meaning": "Texto a buscar."
      }
    ]
  },
  {
    "id": "lsof-tunnel-ports",
    "short": "lsof puertos",
    "title": "Ver qué puertos de túnel están ocupados",
    "description": "Los puertos 9081 a 9083 son dev, qa y prod.",
    "command": "lsof -nP -iTCP:9081-9083 -sTCP:LISTEN",
    "page": "/kubernetes/red#lsof-tunnel-ports",
    "parts": [
      {
        "token": "lsof",
        "meaning": "Lista archivos y conexiones abiertas por procesos (los sockets también cuentan)."
      },
      {
        "token": "-n",
        "meaning": "No resuelve nombres de host (más rápido)."
      },
      {
        "token": "-P",
        "meaning": "No traduce puertos a nombres de servicio."
      },
      {
        "token": "-iTCP:9081-9083",
        "meaning": "Solo conexiones TCP en ese rango de puertos.",
        "variable": true
      },
      {
        "token": "-sTCP:LISTEN",
        "meaning": "Solo las que están escuchando, es decir, los túneles abiertos."
      }
    ]
  },
  {
    "id": "kill-tunnel",
    "short": "kill túnel",
    "title": "Cerrar el túnel de un puerto",
    "description": "Termina solo el proceso que escucha en ese puerto.",
    "command": "kill $(lsof -t -nP -iTCP:9081 -sTCP:LISTEN)",
    "page": "/kubernetes/red#kill-tunnel",
    "parts": [
      {
        "token": "kill",
        "meaning": "Envía una señal de terminación a un proceso."
      },
      {
        "token": "$( ... )",
        "meaning": "Sustitución de comando: el resultado de lo de dentro se usa como argumento de `kill`."
      },
      {
        "token": "lsof -t",
        "meaning": "`-t` imprime solo el PID, listo para pasarlo a `kill`."
      },
      {
        "token": "-nP",
        "meaning": "No resuelve nombres de host ni de puertos."
      },
      {
        "token": "-iTCP:9081",
        "meaning": "Conexiones TCP del puerto indicado.",
        "variable": true
      },
      {
        "token": "-sTCP:LISTEN",
        "meaning": "Solo las que escuchan."
      }
    ]
  },
  {
    "id": "pkill-port-forward",
    "short": "pkill -f",
    "title": "Cerrar todos los túneles",
    "description": "Cierra **todos** los `port-forward`, también los de otros proyectos o clusters, si los hay.",
    "command": "pkill -f 'port-forward'",
    "page": "/kubernetes/red#pkill-port-forward",
    "parts": [
      {
        "token": "pkill",
        "meaning": "Termina procesos por patrón en lugar de por PID."
      },
      {
        "token": "-f",
        "meaning": "Compara contra la línea de comando completa."
      },
      {
        "token": "'port-forward'",
        "meaning": "Patrón: todo proceso cuya línea contenga ese texto."
      }
    ]
  },
  {
    "id": "kubectl-scale-one",
    "short": "scale 1",
    "title": "Volver a 1 réplica",
    "description": "Deshace el escalado de la demo.",
    "command": "kubectl --context docker-desktop scale deploy/java-basic-api -n dev --replicas=1",
    "page": "/kubernetes/red#kubectl-scale-one",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "scale",
        "meaning": "Cambia el número de réplicas de un Deployment."
      },
      {
        "token": "deploy/java-basic-api",
        "meaning": "Objeto sobre el que actúa, con formato `tipo/nombre` (`deploy` = Deployment).",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "--replicas=1",
        "meaning": "Número de réplicas deseado.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-run-curl-test",
    "short": "run curl-test",
    "title": "Lanzar requests contra el Service desde dentro del cluster",
    "description": "Crea un pod temporal con curl y lanza 8 peticiones al nombre DNS del Service. Con el Service, las conexiones se reparten entre las réplicas.",
    "command": "kubectl --context docker-desktop run curl-test -n dev --rm -it --restart=Never --image=curlimages/curl --command -- sh -c 'for i in 1 2 3 4 5 6 7 8; do curl -s http://java-basic-api/hello; echo; done'",
    "page": "/kubernetes/red#kubectl-run-curl-test",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "run curl-test",
        "meaning": "Crea un pod suelto llamado `curl-test`."
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      },
      {
        "token": "--rm",
        "meaning": "Borra el pod al terminar."
      },
      {
        "token": "-it",
        "meaning": "Interactivo con terminal, para ver la salida y esperar a que acabe."
      },
      {
        "token": "--restart=Never",
        "meaning": "Crea un pod simple (no un Deployment) y no lo reinicia al terminar."
      },
      {
        "token": "--image=curlimages/curl",
        "meaning": "Imagen mínima que trae `curl`."
      },
      {
        "token": "--command --",
        "meaning": "Lo que sigue es el comando a ejecutar, no argumentos de la imagen."
      },
      {
        "token": "sh -c '...'",
        "meaning": "Ejecuta la cadena como un script de shell: el bucle de 8 peticiones."
      },
      {
        "token": "curl -s",
        "meaning": "Hace la petición en modo silencioso, sin barra de progreso."
      },
      {
        "token": "http://java-basic-api/hello",
        "meaning": "DNS del Service dentro del namespace: basta el nombre del Service.",
        "variable": true
      }
    ]
  },
  {
    "id": "kubectl-logs-count",
    "short": "logs | uniq -c",
    "title": "Contar cuántos requests atendió cada pod",
    "description": "Cuenta las líneas de access log por pod. Con el Service debe haber reparto entre los pods.",
    "command": "kubectl --context docker-desktop logs -n dev -l app=java-basic-api --prefix --since=1m | grep 'GET /hello' | cut -d' ' -f1 | sort | uniq -c",
    "page": "/kubernetes/red#kubectl-logs-count",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "logs ... -l app=java-basic-api --prefix --since=1m",
        "meaning": "Logs de todas las réplicas del último minuto, con el nombre del pod al inicio de cada línea."
      },
      {
        "token": "| grep 'GET /hello'",
        "meaning": "Conserva solo las líneas de peticiones a `/hello`.",
        "variable": true
      },
      {
        "token": "| cut -d' ' -f1",
        "meaning": "Corta cada línea por espacios y se queda con el primer campo: el nombre del pod."
      },
      {
        "token": "| sort",
        "meaning": "Ordena para que los nombres iguales queden juntos."
      },
      {
        "token": "| uniq -c",
        "meaning": "Agrupa líneas consecutivas iguales y antepone cuántas hay: requests por pod."
      }
    ]
  },
  {
    "id": "curl-loop-tunnel",
    "short": "curl x8 túnel",
    "title": "Repetir con port-forward",
    "description": "Ocho peticiones por el túnel, desde otra terminal.",
    "command": "for i in $(seq 1 8); do curl -s localhost:9081/hello; echo; done",
    "page": "/kubernetes/red#curl-loop-tunnel",
    "parts": [
      {
        "token": "for i in $(seq 1 8)",
        "meaning": "Repite el bloque 8 veces (`seq 1 8` genera 1, 2, ... 8)."
      },
      {
        "token": "do ... done",
        "meaning": "Delimita lo que se repite."
      },
      {
        "token": "curl -s localhost:9081/hello",
        "meaning": "Petición silenciosa al túnel local.",
        "variable": true
      },
      {
        "token": "echo",
        "meaning": "Salto de línea entre respuestas."
      }
    ]
  },
  {
    "id": "kubectl-get-endpoints",
    "short": "get endpoints",
    "title": "Comprobar los endpoints de un Service",
    "description": "Si la lista está vacía, no hay pods elegidos por el `selector` del Service.",
    "command": "kubectl --context docker-desktop get endpoints java-basic-api -n dev",
    "page": "/kubernetes/errores#kubectl-get-endpoints",
    "parts": [
      {
        "token": "kubectl",
        "meaning": "Cliente de línea de comandos de Kubernetes."
      },
      {
        "token": "--context docker-desktop",
        "meaning": "Fija el cluster al que va el comando, para no tocar otro por error."
      },
      {
        "token": "get endpoints",
        "meaning": "Lista las IPs y puertos de los pods detrás de un Service."
      },
      {
        "token": "java-basic-api",
        "meaning": "Nombre del Service.",
        "variable": true
      },
      {
        "token": "-n dev",
        "meaning": "Namespace sobre el que actúa el comando.",
        "variable": true
      }
    ]
  }
];
