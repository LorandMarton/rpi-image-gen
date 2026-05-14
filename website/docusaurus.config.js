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
  onBrokenMarkdownLinks: 'warn',

  plugins: ['@asciidoc-js/docusaurus-asciidoc'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          include: ['**/*.{md,mdx,adoc}'],
          editUrl:
            'https://github.com/LorandMarton/rpi-image-gen/tree/master/website/',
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
