import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Cheatsheets',
  tagline: 'Comandos y referencias rápidas de lo que vamos aprendiendo',
  favicon: 'img/favicon.ico',

  future: {v4: true},

  url: 'https://jonakmex.github.io',
  baseUrl: '/knowledge-base/',
  organizationName: 'jonakmex',
  projectName: 'knowledge-base',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {defaultLocale: 'es', locales: ['es']},

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/', // el sitio ES la documentación
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['es', 'en'],
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  themeConfig: {
    colorMode: {defaultMode: 'dark', respectPrefersColorScheme: true},
    navbar: {
      title: 'Cheatsheets',
      logo: {alt: 'Cheatsheets', src: 'img/logo.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'cheatsheets', position: 'left', label: 'Cheatsheets'},
      ],
    },
    footer: {
      style: 'dark',
      copyright: 'Base de conocimientos personal',
    },
    docs: {sidebar: {hideable: true}},
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'docker', 'yaml', 'java', 'properties'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
