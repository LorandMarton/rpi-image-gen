// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'rpi-image-gen',
  tagline: 'Raspberry Pi image generation',
  favicon: 'img/favicon.ico',

  url: 'https://lorandmarton.github.io',
  baseUrl: '/rpi-image-gen/',

  organizationName: 'LorandMarton',
  projectName: 'rpi-image-gen',

  trailingSlash: true,

  onBrokenLinks: 'warn',
  // onBrokenMarkdownLinks: 'warn',

plugins: [
  '@asciidoc-js/docusaurus-asciidoc',

  [
    '@docusaurus/plugin-content-docs',
    {
      id: 'reference',
      path: '..',
      routeBasePath: 'reference',
      sidebarPath: './sidebarsReference.js',
      include: [
        'README.adoc',

        'bin/**/*.adoc',

        'contrib/**/*.adoc',
        'contrib/**/*.md',

        'device/**/*.adoc',

        'examples/**/*.adoc',
        'examples/**/*.md',

        'image/**/*.adoc',

        'layer/**/*.adoc',
        'layer/**/*.md',

        'site/**/*.adoc',

        'templates/**/*.md',
      ],
      exclude: [
        'website/**',
        'docs/**',
        'node_modules/**',
        '**/node_modules/**',
      ],
      editUrl:
        'https://github.com/LorandMarton/rpi-image-gen/tree/master/',
    },
  ],
],

markdown: {
  format: 'detect',
  hooks: {
    onBrokenMarkdownLinks: 'warn',
  },
},

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        // Keep this false because our docs are loaded from multiple folders
        // outside the Docusaurus website/ directory.
        hashed: false,

        indexDocs: true,
        indexBlog: false,
        indexPages: false,

        docsRouteBasePath: ['/', 'reference'],

        language: ['en'],
        searchBarPosition: 'right',
        explicitSearchResultPath: true,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '../docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          include: ['**/*.adoc'],
          exclude: ['index.md'],
          editUrl:
            'https://github.com/LorandMarton/rpi-image-gen/tree/master/docs/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'rpi-image-gen',
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'Docs',
          },
          {
            type: 'docSidebar',
            docsPluginId: 'reference',
            sidebarId: 'referenceSidebar',
            position: 'left',
            label: 'Reference',
          },
          {
            href: 'https://github.com/LorandMarton/rpi-image-gen',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Overview',
                to: '/',
              },
              {
                label: 'Execution',
                to: '/execution/',
              },
              {
                label: 'Configuration',
                to: '/config/',
              },
              {
                label: 'Layers',
                to: '/layer/',
              },
              {
                label: 'Provisioning',
                to: '/provisioning/',
              },
              {
                label: 'Reference',
                to: '/reference/README/',
              },
            ],
          },
          {
            title: 'Project',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/LorandMarton/rpi-image-gen',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} rpi-image-gen.`,
      },
    }),
};

export default config;