import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  cheatsheets: [
    'index',
    {
      type: 'category',
      label: 'Docker',
      link: {type: 'doc', id: 'docker/index'},
      items: ['docker/imagenes', 'docker/contenedores', 'docker/dockerfile'],
    },
  ],
};

export default sidebars;
