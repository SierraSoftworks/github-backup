import { defineUserConfig, PageHeader } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { classicTheme } from '@vuepress/theme-classic'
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

  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } } }),

  extendsPage(page, app) {
    const fixedHeaders = page.headers || []
    fixedHeaders.forEach(header => fixPageHeader(header))

    page.headers = fixedHeaders;
  },

  theme: classicTheme({
    logo: 'https://cdn.sierrasoftworks.com/logos/icon.png',
    logoDark: 'https://cdn.sierrasoftworks.com/logos/icon_light.png',

    repo: "SierraSoftworks/github-backup",
    docsDir: 'docs',
    navbar: [
      {
        text: "Getting Started",
        link: "/guide/README.md",
      },
      {
        text: "Advanced",
        children: [
          '/advanced/filters.md',
          '/advanced/query-params.md',
          '/advanced/refspecs.md',
          '/advanced/recovery.md',
          '/advanced/retries.md'
        ]
      },
      {
        text: "Reference",
        children: [
          '/reference/repo.md',
          '/reference/release.md',
          '/reference/gist.md'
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
          children: [
            '/guide/README.md',
            '/guide/enterprise.md',
            '/guide/telemetry.md',
            '/guide/monitors.md'
          ]
        },
        {
          text: "Reference",
          children: [
            '/reference/repo.md',
            '/reference/release.md',
            '/reference/gist.md'
          ]
        },
        {
          text: "Advanced",
          children: [
            '/advanced/filters.md',
            '/advanced/query-params.md',
            '/advanced/refspecs.md',
            '/advanced/recovery.md',
            '/advanced/retries.md'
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
