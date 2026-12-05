import type {Flow} from '../types';

export const dockerFlow: Flow = {
  id: 'docker',
  cols: 5,
  rows: 2,
  nodes: [
    {id: 'build', cmd: 'docker-build', label: '1. Construir imagen', col: 0, row: 0},
    {id: 'target', cmd: 'docker-build-target', label: 'Depurar un stage', col: 0, row: 1, optional: true},
    {id: 'tag', cmd: 'docker-tag', label: '2. Etiquetar versión', col: 1, row: 0},
    {id: 'run', cmd: 'docker-run-detached', label: '3. Correr en segundo plano', col: 2, row: 0},
    {id: 'logs', cmd: 'docker-logs', label: '4. Ver logs', col: 3, row: 0},
    {id: 'stop', cmd: 'docker-stop', label: '5. Detener', col: 4, row: 0},
    {id: 'save', cmd: 'docker-save-import', label: 'Copiar al nodo de K8s', col: 2, row: 1, optional: true},
    {id: 'crictl', cmd: 'crictl-images', label: 'Verificar en el nodo', col: 3, row: 1, optional: true},
  ],
  edges: [
    {from: 'build', to: 'tag'},
    {from: 'build', to: 'target', label: 'depurar'},
    {from: 'tag', to: 'run', label: 'local'},
    {from: 'run', to: 'logs'},
    {from: 'logs', to: 'stop'},
    {from: 'tag', to: 'save', label: 'para Kubernetes'},
    {from: 'save', to: 'crictl'},
  ],
};
