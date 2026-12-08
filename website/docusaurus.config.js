import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'TaskLab',
  tagline: 'Organize tarefas. Entenda o sistema. Explore os testes.',
  favicon: 'img/tasklab.svg',
  url: 'https://luizclaudio212.github.io',
  baseUrl: '/cucumber-e2e-ifal/',
  organizationName: 'LuizClaudio212',
  projectName: 'cucumber-e2e-ifal',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'pt-BR', locales: ['pt-BR']},
  markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  themes: ['@docusaurus/theme-mermaid'],
  presets: [['classic', {
    docs: {
      sidebarPath: './sidebars.js',
      editUrl: 'https://github.com/LuizClaudio212/cucumber-e2e-ifal/tree/main/website/',
    },
    blog: {
      blogTitle: 'Novidades do TaskLab',
      blogDescription: 'Evolução do sistema e da documentação.',
      showReadingTime: true,
      editUrl: 'https://github.com/LuizClaudio212/cucumber-e2e-ifal/tree/main/website/',
      onInlineTags: 'throw', onInlineAuthors: 'throw', onUntruncatedBlogPosts: 'throw',
      feedOptions: {type: ['rss', 'atom'], copyright: 'Luiz Claudio / Jose Gouveia'},
    },
    theme: {customCss: './src/css/custom.css'},
  }]],
  themeConfig: {
    image: 'img/tasklab-quadro.png',
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    navbar: {
      title: 'TaskLab',
      logo: {alt: 'TaskLab: listas e tarefas', src: 'img/tasklab.svg'},
      items: [
        {type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Documentação'},
        {to: '/blog', label: 'Novidades', position: 'left'},
        {to: '/sobre', label: 'Sobre', position: 'left'},
        {href: 'https://github.com/LuizClaudio212/cucumber-e2e-ifal', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Aprenda a usar', items: [
          {label: 'Instalação', to: '/docs/guia-do-usuario/instalacao'},
          {label: 'Primeiros passos', to: '/docs/guia-do-usuario/primeiros-passos'},
        ]},
        {title: 'Explore o projeto', items: [
          {label: 'Arquitetura', to: '/docs/arquitetura/visao-geral'},
          {label: 'Testes automatizados', to: '/docs/testes/execucao-e-cenarios'},
        ]},
        {title: 'Acompanhe', items: [
          {label: 'Sobre a dupla', to: '/sobre'},
          {label: 'Código no GitHub', href: 'https://github.com/LuizClaudio212/cucumber-e2e-ifal'},
        ]},
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Luiz Claudio / Jose Gouveia — IFAL Campus Maceió. Feito com Docusaurus.`,
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula,
      additionalLanguages: ['powershell', 'bash', 'json', 'gherkin', 'http']},
  },
};
export default config;
