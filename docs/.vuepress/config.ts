import { defineUserConfig, PageHeader } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { path } from '@vuepress/utils'

import { registerComponentsPlugin } from '@vuepress/plugin-register-components'

function htmlDecode(input: string): string {
  return input.replace("&#39;", "'").replace("&amp;", "&").replace("&quot;", '"')
}

function fixPageHeader(header: PageHeader) {
  header.title = htmlDecode(header.title)
  header.children.forEach(child => fixPageHeader(child))
}

export default defineUserConfig({
  lang: 'en-GB',
  title: 'GitHub Backup',
  description: "Automatically backup your GitHub repositories.",

  head: [
    ['meta', { name: "description", content: "Automatically backup your GitHub repositories and releases, just in case." }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ["script", {
        async: "",
        src: "https://analytics.sierrasoftworks.com/tracker.js",
        "data-api": "https://analytics.sierrasoftworks.com",
        "data-auto-capture-exceptions": "true"
    }],
  ],

  // The theme helper imports a VuePress `@temp` module, which only resolves when
  // it is bundled into the SSR build rather than loaded from node_modules.
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } } }),

  extendsPage(page, app) {
    const fixedHeaders = page.headers || []
    fixedHeaders.forEach(header => fixPageHeader(header))

    page.headers = fixedHeaders;
  },

  theme: defaultTheme({
    logo: {
      light: 'https://cdn.sierrasoftworks.com/logos/icon.png',
      dark: 'https://cdn.sierrasoftworks.com/logos/icon_light.png',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/SierraSoftworks/github-backup' },
    ],

    editLink: {
      pattern: 'https://github.com/SierraSoftworks/github-backup/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    nav: [
      {
        text: "Getting Started",
        link: "/guide/README.md",
      },
      {
        text: "Advanced",
        items: [
          { link: '/advanced/filters.md' },
          { link: '/advanced/query-params.md' },
          { link: '/advanced/refspecs.md' },
          { link: '/advanced/recovery.md' },
          { link: '/advanced/retries.md' },
        ]
      },
      {
        text: "Reference",
        items: [
          { link: '/reference/repo.md' },
          { link: '/reference/release.md' },
          { link: '/reference/gist.md' },
        ]
      },
      {
        text: "Report an Issue",
        link: "https://github.com/SierraSoftworks/github-backup/issues/new",
        target: "_blank"
      }
    ],

    sidebar: {
      '/': [
        {
          text: "Getting Started",
          items: [
            { link: '/guide/README.md' },
            { link: '/guide/enterprise.md' },
            { link: '/guide/telemetry.md' },
            { link: '/guide/monitors.md' },
          ]
        },
        {
          text: "Reference",
          items: [
            { link: '/reference/repo.md' },
            { link: '/reference/release.md' },
            { link: '/reference/gist.md' },
          ]
        },
        {
          text: "Advanced",
          items: [
            { link: '/advanced/filters.md' },
            { link: '/advanced/query-params.md' },
            { link: '/advanced/refspecs.md' },
            { link: '/advanced/recovery.md' },
            { link: '/advanced/retries.md' },
          ]
        }
      ],
    }
  }),

  plugins: [
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, './components'),
    })
  ]
})
