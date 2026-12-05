import type {Flow} from '../types';

export const helmFlows: Record<string, Flow> = {
  "helm-chart": {
    "id": "helm-chart",
    "cols": 5,
    "rows": 2,
    "nodes": [
      {
        "id": "create",
        "cmd": "helm-create",
        "label": "1. Crear esqueleto",
        "col": 0,
        "row": 0
      },
      {
        "id": "lint",
        "cmd": "helm-lint",
        "label": "2. Validar",
        "col": 1,
        "row": 0
      },
      {
        "id": "tpl",
        "cmd": "helm-template",
        "label": "3. Renderizar",
        "col": 2,
        "row": 0
      },
      {
        "id": "tplf",
        "cmd": "helm-template-values",
        "label": "Con valores de ambiente",
        "col": 3,
        "row": 0,
        "optional": true
      },
      {
        "id": "tpls",
        "cmd": "helm-template-show-only",
        "label": "Un solo archivo",
        "col": 4,
        "row": 0,
        "optional": true
      },
      {
        "id": "set",
        "cmd": "helm-template-set",
        "label": "Probar un valor",
        "col": 2,
        "row": 1,
        "optional": true
      },
      {
        "id": "diff",
        "cmd": "helm-template-diff",
        "label": "Comparar con k8s",
        "col": 4,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "create",
        "to": "lint"
      },
      {
        "from": "lint",
        "to": "tpl"
      },
      {
        "from": "tpl",
        "to": "tplf",
        "label": "-f"
      },
      {
        "from": "tplf",
        "to": "tpls",
        "label": "-s"
      },
      {
        "from": "tpl",
        "to": "set",
        "label": "--set"
      },
      {
        "from": "tpls",
        "to": "diff",
        "label": "migrando"
      }
    ]
  },
  "helm-instalar": {
    "id": "helm-instalar",
    "cols": 5,
    "rows": 2,
    "nodes": [
      {
        "id": "dry",
        "cmd": "helm-install-dry-run",
        "label": "1. Validar en el cluster",
        "col": 0,
        "row": 0,
        "optional": true
      },
      {
        "id": "up",
        "cmd": "helm-upgrade-install",
        "label": "2. Instalar o actualizar",
        "col": 1,
        "row": 0
      },
      {
        "id": "st",
        "cmd": "helm-status",
        "label": "3. Ver estado",
        "col": 2,
        "row": 0
      },
      {
        "id": "vals",
        "cmd": "helm-get-values",
        "label": "Ver valores",
        "col": 3,
        "row": 0,
        "optional": true
      },
      {
        "id": "ls",
        "cmd": "helm-list-all",
        "label": "Ver releases",
        "col": 4,
        "row": 0,
        "optional": true
      },
      {
        "id": "inst",
        "cmd": "helm-install",
        "label": "Solo primera vez",
        "col": 1,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "dry",
        "to": "up"
      },
      {
        "from": "up",
        "to": "st"
      },
      {
        "from": "st",
        "to": "vals"
      },
      {
        "from": "vals",
        "to": "ls"
      },
      {
        "from": "up",
        "to": "inst",
        "label": "o"
      }
    ]
  },
  "helm-config": {
    "id": "helm-config",
    "cols": 5,
    "rows": 1,
    "nodes": [
      {
        "id": "dry",
        "cmd": "helm-upgrade-dry-run-grep",
        "label": "1. Ver el cambio",
        "col": 0,
        "row": 0,
        "optional": true
      },
      {
        "id": "up",
        "cmd": "helm-upgrade-install",
        "label": "2. Aplicar",
        "col": 1,
        "row": 0
      },
      {
        "id": "rs",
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
        "id": "curl",
        "cmd": "curl-hello",
        "label": "5. Comprobar",
        "col": 4,
        "row": 0
      }
    ],
    "edges": [
      {
        "from": "dry",
        "to": "up"
      },
      {
        "from": "up",
        "to": "rs",
        "label": "pods"
      },
      {
        "from": "rs",
        "to": "wait"
      },
      {
        "from": "wait",
        "to": "curl"
      }
    ]
  },
  "helm-rollback": {
    "id": "helm-rollback",
    "cols": 5,
    "rows": 3,
    "nodes": [
      {
        "id": "hist",
        "cmd": "helm-history",
        "label": "1. Ver historial",
        "col": 0,
        "row": 0
      },
      {
        "id": "rb",
        "cmd": "helm-rollback-5",
        "label": "2. Volver a revisión",
        "col": 1,
        "row": 0
      },
      {
        "id": "rs",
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
        "id": "curl",
        "cmd": "curl-hello",
        "label": "5. Comprobar",
        "col": 4,
        "row": 0
      },
      {
        "id": "rev",
        "cmd": "git-revert",
        "label": "6. Revertir el archivo",
        "col": 4,
        "row": 1
      },
      {
        "id": "chk",
        "cmd": "git-checkout-values",
        "label": "Si no hay commit",
        "col": 4,
        "row": 2,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "hist",
        "to": "rb"
      },
      {
        "from": "rb",
        "to": "rs"
      },
      {
        "from": "rs",
        "to": "wait"
      },
      {
        "from": "wait",
        "to": "curl"
      },
      {
        "from": "curl",
        "to": "rev",
        "label": "archivo"
      },
      {
        "from": "rev",
        "to": "chk",
        "label": "o"
      }
    ]
  },
  "helm-desinstalar": {
    "id": "helm-desinstalar",
    "cols": 5,
    "rows": 2,
    "nodes": [
      {
        "id": "un",
        "cmd": "helm-uninstall",
        "label": "1. Desinstalar",
        "col": 0,
        "row": 0
      },
      {
        "id": "ls",
        "cmd": "helm-list-ns",
        "label": "2. Ver releases",
        "col": 1,
        "row": 0
      },
      {
        "id": "all",
        "cmd": "kubectl-get-all-cm",
        "label": "3. Ver objetos",
        "col": 2,
        "row": 0
      },
      {
        "id": "del",
        "cmd": "kubectl-delete-namespace",
        "label": "Borrar namespace",
        "col": 3,
        "row": 0,
        "optional": true
      },
      {
        "id": "gn",
        "cmd": "kubectl-get-namespace",
        "label": "Comprobar",
        "col": 4,
        "row": 0,
        "optional": true
      },
      {
        "id": "kill",
        "cmd": "kill-tunnel",
        "label": "Cerrar túnel",
        "col": 0,
        "row": 1,
        "optional": true
      },
      {
        "id": "again",
        "cmd": "helm-upgrade-install",
        "label": "Volver a desplegar",
        "col": 4,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "un",
        "to": "ls"
      },
      {
        "from": "ls",
        "to": "all"
      },
      {
        "from": "all",
        "to": "del",
        "label": "todo"
      },
      {
        "from": "del",
        "to": "gn"
      },
      {
        "from": "un",
        "to": "kill",
        "label": "túnel"
      },
      {
        "from": "gn",
        "to": "again",
        "label": "redesplegar"
      }
    ]
  },
  "helm-ciclo": {
    "id": "helm-ciclo",
    "cols": 5,
    "rows": 2,
    "nodes": [
      {
        "id": "up",
        "cmd": "helm-upgrade-image",
        "label": "1. Actualizar imagen",
        "col": 0,
        "row": 0
      },
      {
        "id": "hist",
        "cmd": "helm-history",
        "label": "2. Ver historial",
        "col": 1,
        "row": 0
      },
      {
        "id": "rb",
        "cmd": "helm-rollback",
        "label": "3. Revertir",
        "col": 2,
        "row": 0,
        "optional": true
      },
      {
        "id": "base",
        "cmd": "helm-upgrade-base",
        "label": "Volver a base",
        "col": 3,
        "row": 0,
        "optional": true
      },
      {
        "id": "un",
        "cmd": "helm-uninstall",
        "label": "Desinstalar",
        "col": 4,
        "row": 0,
        "optional": true
      },
      {
        "id": "st",
        "cmd": "helm-status",
        "label": "Ver estado",
        "col": 0,
        "row": 1,
        "optional": true
      },
      {
        "id": "vals",
        "cmd": "helm-get-values",
        "label": "Ver valores",
        "col": 1,
        "row": 1,
        "optional": true
      },
      {
        "id": "ls",
        "cmd": "helm-list-all",
        "label": "Ver releases",
        "col": 2,
        "row": 1,
        "optional": true
      }
    ],
    "edges": [
      {
        "from": "up",
        "to": "hist"
      },
      {
        "from": "hist",
        "to": "rb",
        "label": "si falló"
      },
      {
        "from": "rb",
        "to": "base"
      },
      {
        "from": "base",
        "to": "un"
      },
      {
        "from": "up",
        "to": "st",
        "label": "verificar"
      },
      {
        "from": "st",
        "to": "vals"
      },
      {
        "from": "vals",
        "to": "ls"
      }
    ]
  }
};
