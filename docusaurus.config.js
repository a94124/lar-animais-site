// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Lar de Animais',
  tagline: 'Gestão simples de um abrigo de animais',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://a94124.github.io',
  baseUrl: '/lar-animais-site/',

  organizationName: 'a94124',
  projectName: 'lar-animais-site',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pt',
    locales: ['pt'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/a94124/lar-animais-site/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/a94124/lar-animais-site/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Lar de Animais',
        logo: {
          alt: 'Logótipo do Lar de Animais',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {to: '/blog', label: 'Blog', position: 'left'},
          {
            href: 'https://github.com/a94124/lar-animais',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Introdução', to: '/docs/intro'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {
                label: 'Repositório da aplicação',
                href: 'https://github.com/a94124/lar-animais',
              },
              {
                label: 'Repositório do site',
                href: 'https://github.com/a94124/lar-animais-site',
              },
            ],
          },
          {
            title: 'Mais',
            items: [{label: 'Blog', to: '/blog'}],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Lar de Animais, UAlg (ISE). Feito com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
