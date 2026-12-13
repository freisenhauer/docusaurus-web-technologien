import {prismFolien} from './src/css/prismFolien';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'path';
import restoreExpressionIndentation from './src/remark/restoreExpressionIndentation';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Web Technologien',
  tagline: 'Skript und Unterlagen zur Vorlesung "Web Technologien" von Frederic Reisenhauer',
  favicon: 'img/logo.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          remarkPlugins: [restoreExpressionIndentation],
        },
        pages: {
          remarkPlugins: [restoreExpressionIndentation],
        },
        theme: {
          customCss: [
            require.resolve('@fontsource-variable/inter'),
            require.resolve('@fontsource-variable/jetbrains-mono'),
            './src/css/custom.css',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    path.resolve(__dirname, 'plugins/fetch-exercises'),
  ],
  themes: ['@docusaurus/theme-live-codeblock'],
  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Web Technologien',
      logo: {
        alt: 'Web Technologien Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Vorlesung',
        },
        {
          to: '/uebungen',
          position: 'left',
          label: 'Übungen',
        },
        {
          to: '/pruefungsleistung',
          position: 'left',
          label: 'Prüfungsleistung',
        },
        {
          href: 'https://github.com/freisenhauer/docusaurus-web-technologien',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Inhalte',
          items: [
            {
              label: 'Vorlesung',
              to: '/docs/Einführung in Web-Technologien',
            },
            {
              label: 'Übungen',
              to: '/uebungen',
            },
          ],
        },
        {
          title: 'Prüfung',
          items: [
            {
              label: 'Prüfungsleistung',
              to: '/pruefungsleistung',
            },
          ],
        },
        {
          title: 'GitHub',
          items: [
            {
              label: 'Skript-Repository',
              href: 'https://github.com/freisenhauer/docusaurus-web-technologien',
            },
            {
              label: 'Übungs-Repository',
              href: 'https://github.com/freisenhauer/uebungen-web-technologien',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Frederic Reisenhauer. Built with Docusaurus.`,
    },
    prism: {
      theme: prismFolien,
      darkTheme: prismFolien,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
