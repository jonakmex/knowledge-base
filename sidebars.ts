import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  cheatsheets: [
    'index',
    'mapa-general',
    {
      type: 'category',
      label: 'Docker',
      link: {type: 'doc', id: 'docker/index'},
      items: ['docker/mapa', 'docker/imagenes', 'docker/contenedores', 'docker/dockerfile'],
    },
    {
      type: 'category',
      label: 'Kubernetes',
      link: {type: 'doc', id: 'kubernetes/index'},
      items: [
        'kubernetes/mapa',
        'kubernetes/contexto',
        'kubernetes/desplegar',
        'kubernetes/inspeccionar',
        'kubernetes/red',
        'kubernetes/probes-recursos',
        'kubernetes/errores',
      ],
    },
    {
      type: 'category',
      label: 'Helm',
      link: {type: 'doc', id: 'helm/index'},
      items: ['helm/mapa', 'helm/comandos-base', 'helm/anatomia-chart', 'helm/escribir-chart', 'helm/ambientes', 'helm/ciclo-de-vida', 'helm/receta-cambiar-config', 'helm/receta-rollback', 'helm/receta-desinstalar', 'helm/helm-vs-kubectl'],
    },
    {
      type: 'category',
      label: 'Ejemplos java-basic-api',
      link: {type: 'doc', id: 'ejemplos/index'},
      items: ['ejemplos/kubectl', 'ejemplos/helm-chart', 'ejemplos/comparacion'],
    },
  ],
};

export default sidebars;
