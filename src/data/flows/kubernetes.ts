import type {Flow} from '../types';

export const kubernetesFlows: Record<string, Flow> = {
  "k8s-desplegar": {
    "id": "k8s-desplegar",
    "cols": 5,
    "rows": 1,
    "nodes": [
      {
        "id": "dry",
        "cmd": "kubectl-apply-dry-run",
        "label": "1. Validar antes",
        "col": 0,
        "row": 0,
        "optional": true
      },
      {
        "id": "env",
        "cmd": "kubectl-apply-env",
        "label": "2. Crear el ambiente",
        "col": 1,
        "row": 0
      },
      {
        "id": "app",
        "cmd": "kubectl-apply-app",
        "label": "3. Desplegar la app",
        "col": 2,
        "row": 0
      },
      {
        "id": "wait",
        "cmd": "kubectl-rollout-status",
        "label": "4. Esperar",
        "col": 3,
        "row": 0
      },
      {
        "id": "pods",
        "cmd": "kubectl-get-pods",
        "label": "5. Ver pods",
        "col": 4,
        "row": 0
      }
    ],
    "edges": [
      {
        "from": "dry",
        "to": "env"
      },
      {
        "from": "env",
        "to": "app"
      },
      {
        "from": "app",
        "to": "wait"
      },
      {
        "from": "wait",
        "to": "pods"
      }
    ]
  },
  "k8s-config": {
    "id": "k8s-config",
    "cols": 4,
    "rows": 2,
    "nodes": [
      {
        "id": "diff",
        "cmd": "kubectl-diff",
        "label": "1. Ver el cambio",
        "col": 0,
        "row": 0,
        "optional": true
      },
      {
        "id": "apply",
        "cmd": "kubectl-apply-app",
        "label": "2. Aplicar",
        "col": 1,
        "row": 0
      },
      {
        "id": "restart",
        "cmd": "kubectl-rollout-restart",
        "label": "3. Reiniciar pods",
        "col": 2,
        "row": 0
      },
      {
        "id": "wait",
        "cmd": "kubectl-rollout-status",
        "label": "4. Esperar",
        "col": 3,
        "row": 0
      },
      {
        "id": "env",
        "cmd": "kubectl-exec-env",
        "label": "Verificar variables",
        "col": 3,
        "row": 1,
        "optional": true
      },
      {
        "id": "scale",
        "cmd": "kubectl-scale",
        "label": "Escalar réplicas",
        "col": 1,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "diff",
        "to": "apply"
      },
      {
        "from": "apply",
        "to": "restart",
        "label": "config"
      },
      {
        "from": "restart",
        "to": "wait"
      },
      {
        "from": "wait",
        "to": "env",
        "label": "comprobar"
      },
      {
        "from": "apply",
        "to": "scale",
        "label": "o escalar"
      }
    ]
  },
  "k8s-diagnosticar": {
    "id": "k8s-diagnosticar",
    "cols": 5,
    "rows": 2,
    "nodes": [
      {
        "id": "pods",
        "cmd": "kubectl-get-pods",
        "label": "1. Ver estado",
        "col": 0,
        "row": 0
      },
      {
        "id": "desc",
        "cmd": "kubectl-describe-pod",
        "label": "2. Ver eventos",
        "col": 1,
        "row": 0
      },
      {
        "id": "logs",
        "cmd": "kubectl-logs-follow",
        "label": "3. Ver logs",
        "col": 2,
        "row": 0
      },
      {
        "id": "exec",
        "cmd": "kubectl-exec-sh",
        "label": "4. Entrar al pod",
        "col": 3,
        "row": 0
      },
      {
        "id": "env",
        "cmd": "kubectl-exec-env",
        "label": "Ver variables",
        "col": 4,
        "row": 0,
        "optional": true
      },
      {
        "id": "prev",
        "cmd": "kubectl-logs-previous",
        "label": "Si se reinició",
        "col": 2,
        "row": 1,
        "optional": true
      },
      {
        "id": "eps",
        "cmd": "kubectl-get-endpointslices",
        "label": "Sin tráfico?",
        "col": 1,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "pods",
        "to": "desc",
        "label": "detalle"
      },
      {
        "from": "desc",
        "to": "logs"
      },
      {
        "from": "logs",
        "to": "exec"
      },
      {
        "from": "exec",
        "to": "env"
      },
      {
        "from": "logs",
        "to": "prev",
        "label": "CrashLoop"
      },
      {
        "from": "pods",
        "to": "eps",
        "label": "Service no responde"
      }
    ]
  },
  "k8s-tuneles": {
    "id": "k8s-tuneles",
    "cols": 4,
    "rows": 2,
    "nodes": [
      {
        "id": "pf",
        "cmd": "kubectl-port-forward",
        "label": "1. Abrir túnel",
        "col": 0,
        "row": 0
      },
      {
        "id": "pg",
        "cmd": "pgrep-port-forward",
        "label": "Ver túneles",
        "col": 1,
        "row": 0,
        "optional": true
      },
      {
        "id": "lsof",
        "cmd": "lsof-tunnel-ports",
        "label": "Ver puertos",
        "col": 2,
        "row": 0,
        "optional": true
      },
      {
        "id": "kill",
        "cmd": "kill-tunnel",
        "label": "Cerrar uno",
        "col": 3,
        "row": 0
      },
      {
        "id": "pkill",
        "cmd": "pkill-port-forward",
        "label": "Cerrar todos",
        "col": 3,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "pf",
        "to": "pg",
        "label": "luego"
      },
      {
        "from": "pg",
        "to": "lsof"
      },
      {
        "from": "lsof",
        "to": "kill"
      },
      {
        "from": "lsof",
        "to": "pkill",
        "label": "o todos"
      }
    ]
  },
  "k8s-borrar": {
    "id": "k8s-borrar",
    "cols": 5,
    "rows": 2,
    "nodes": [
      {
        "id": "del",
        "cmd": "kubectl-delete-namespace",
        "label": "1. Borrar ambiente",
        "col": 0,
        "row": 0
      },
      {
        "id": "all",
        "cmd": "kubectl-delete-namespaces",
        "label": "Borrar los tres",
        "col": 0,
        "row": 1,
        "optional": true
      },
      {
        "id": "chk",
        "cmd": "kubectl-get-namespace",
        "label": "2. Comprobar",
        "col": 1,
        "row": 0
      },
      {
        "id": "env",
        "cmd": "kubectl-apply-env",
        "label": "3. Recrear ambiente",
        "col": 2,
        "row": 0
      },
      {
        "id": "app",
        "cmd": "kubectl-apply-app",
        "label": "4. Redesplegar",
        "col": 3,
        "row": 0
      },
      {
        "id": "wait",
        "cmd": "kubectl-rollout-status",
        "label": "5. Esperar",
        "col": 4,
        "row": 0
      }
    ],
    "edges": [
      {
        "from": "del",
        "to": "chk"
      },
      {
        "from": "del",
        "to": "all",
        "label": "los tres"
      },
      {
        "from": "chk",
        "to": "env",
        "label": "recrear"
      },
      {
        "from": "env",
        "to": "app"
      },
      {
        "from": "app",
        "to": "wait"
      }
    ]
  }
};
