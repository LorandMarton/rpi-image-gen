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

  plugins: ['@asciidoc-js/docusaurus-asciidoc'],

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
        hashed: false,
        indexDocs: true,
        indexBlog: false,
        indexPages: false,

        // Docs are now served from the root route tree.
        docsRouteBasePath: '/',

        // Docs are sourced from the repository root, relative to website/.
        docsDir: '..',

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
          // Important: use the repo root as the single docs source root.
          path: '..',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',

          include: [
            'README.adoc',

            'docs/**/*.adoc',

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
            'docs/index.md',
            'node_modules/**',
            '**/node_modules/**',
          ],

          editUrl:
            'https://github.com/LorandMarton/rpi-image-gen/tree/master/',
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
                to: '/docs/',
              },
              {
                label: 'Execution',
                to: '/docs/execution/',
              },
              {
                label: 'Configuration',
                to: '/docs/config/',
              },
              {
                label: 'Layers',
                to: '/docs/layer/',
              },
              {
                label: 'Provisioning',
                to: '/docs/provisioning/',
              },
              {
                label: 'Reference',
                to: '/',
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
