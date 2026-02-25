import { defineConfig } from 'vitepress'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const publicDir = resolve(__dirname, '../public')

// ============================================================================
// TEMPLATE CONFIG — Replace placeholders below with your project's values.
//
//   YOUR_PROJECT_NAME  →  e.g. "EvoMap"
//   YOUR_ORG           →  e.g. "myorg"
//   YOUR_REPO          →  e.g. "evomap-docsite"
//   YOUR_SITE_URL      →  e.g. "https://myorg.github.io/evomap-docsite"
// ============================================================================

const SITE_TITLE = 'YOUR_PROJECT_NAME Docsite'
const SITE_DESC  = 'Architecture, models, APIs, and guides — for humans and AI agents.'
const BASE_PATH  = '/YOUR_REPO/'
const SITE_URL   = 'https://YOUR_ORG.github.io/YOUR_REPO'
const GITHUB_URL = 'https://github.com/YOUR_ORG/YOUR_REPO'

function serveTxtWithCharset(basePath: string) {
  function handleTxt(req: any, res: any, next: any) {
    if (req.url?.endsWith('.txt')) {
      let urlPath = req.url
      if (basePath !== '/' && urlPath.startsWith(basePath)) {
        urlPath = '/' + urlPath.slice(basePath.length)
      }
      const filePath = resolve(publicDir, urlPath.slice(1))
      if (existsSync(filePath)) {
        const content = readFileSync(filePath, 'utf-8')
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
        res.end(content)
        return
      }
    }
    next()
  }
  return {
    name: 'txt-utf8-charset',
    configureServer(server: any) {
      server.middlewares.use(handleTxt)
    },
    configurePreviewServer(server: any) {
      server.middlewares.use(handleTxt)
    },
  }
}

export default defineConfig({
  title: SITE_TITLE,
  description: SITE_DESC,
  base: BASE_PATH,

  vite: {
    plugins: [serveTxtWithCharset(BASE_PATH)],
  },

  head: [
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['link', { rel: 'sitemap', type: 'application/xml', href: `${BASE_PATH}sitemap.xml` }],
  ],

  sitemap: {
    hostname: SITE_URL,
  },

  lastUpdated: true,

  themeConfig: {
    siteTitle: SITE_TITLE,
    logo: '/logo.svg',

    nav: [
      { text: 'AI 导航', link: '/nav/', activeMatch: '^/nav/' },
      { text: '标签', link: '/tags/', activeMatch: '^/tags/' },
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guides/getting-started' },
          { text: '编码规范', link: '/guides/coding-standards' },
          { text: 'Git 工作流', link: '/guides/git-workflow' },
        ],
      },
      {
        text: '开发者',
        items: [
          { text: '开发者入口', link: '/dev/' },
          { text: '架构', link: '/dev/architecture/overview' },
          { text: '模型', link: '/dev/models/overview' },
          { text: 'API', link: '/dev/api/overview' },
          { text: '方案', link: '/dev/solutions/caching' },
        ],
      },
      { text: '更新', link: '/changelog/', activeMatch: '^/changelog/' },
    ],

    sidebar: {
      '/nav/': [
        {
          text: 'AI 导航',
          items: [
            { text: 'AI 导航', link: '/nav/' },
            { text: 'Skill 引入指南', link: '/nav/skill-guide' },
          ],
        },
      ],
      '/dev/': [
        {
          text: '开发者',
          collapsed: false,
          items: [
            { text: '开发者入口', link: '/dev/' },
          ],
        },
        {
          text: '架构',
          collapsed: false,
          items: [
            { text: '系统架构总览', link: '/dev/architecture/overview' },
            { text: '技术栈说明', link: '/dev/architecture/tech-stack' },
            { text: '部署架构', link: '/dev/architecture/deployment' },
          ],
        },
        {
          text: '数据模型',
          collapsed: false,
          items: [
            { text: '数据模型总览', link: '/dev/models/overview' },
            { text: '实体关系', link: '/dev/models/entity-relationship' },
          ],
        },
        {
          text: 'API',
          collapsed: false,
          items: [
            { text: 'API 总览', link: '/dev/api/overview' },
            { text: 'API 设计规范', link: '/dev/api/conventions' },
          ],
        },
        {
          text: '方案',
          collapsed: false,
          items: [
            { text: '缓存方案', link: '/dev/solutions/caching' },
            { text: '认证与授权', link: '/dev/solutions/authentication' },
            { text: '错误处理规范', link: '/dev/solutions/error-handling' },
          ],
        },
      ],
      '/guides/': [
        {
          text: '指南',
          collapsed: false,
          items: [
            { text: '快速开始', link: '/guides/getting-started' },
            { text: '编码规范', link: '/guides/coding-standards' },
            { text: 'Git 工作流', link: '/guides/git-workflow' },
            { text: '贡献指南', link: '/guides/contributing' },
          ],
        },
      ],
      '/changelog/': [
        {
          text: '更新',
          items: [
            { text: '变更记录', link: '/changelog/' },
          ],
        },
      ],
      '/tags/': [
        {
          text: '标签',
          items: [
            { text: '标签索引', link: '/tags/' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: GITHUB_URL },
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: `Copyright © ${new Date().getFullYear()} YOUR_ORG`,
    },

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
      label: '页面导航',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    editLink: {
      pattern: `${GITHUB_URL}/edit/main/docs/:path`,
      text: '在 GitHub 上编辑此页',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
  },
})
