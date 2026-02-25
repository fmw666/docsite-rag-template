<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { useData } from 'vitepress'

const route = useRoute()
const { theme } = useData()

type LinkItem = { text: string; link: string }

const path = computed(() => route.path || '/')

function cleanPath(p: string) {
  // Normalize to help with heuristic suggestions.
  let x = p.trim()
  if (!x.startsWith('/')) x = '/' + x
  x = x.replace(/\/{2,}/g, '/')
  x = x.replace(/index\.html$/i, '')
  x = x.replace(/\.html$/i, '')
  return x
}

const normalizedPath = computed(() => cleanPath(path.value))

const primaryLinks = computed<LinkItem[]>(() => [
  { text: 'AI 导航', link: withBase('/nav/') },
  { text: 'Sitemap', link: withBase('/sitemap.xml') },
  { text: 'llms.txt', link: withBase('/llms.txt') },
  { text: 'Skill 接入指南', link: withBase('/nav/skill-guide') },
  { text: '标签索引', link: withBase('/tags/') },
])

const guessedLinks = computed<LinkItem[]>(() => {
  const p = normalizedPath.value
  const out: LinkItem[] = []

  // Old paths (compat) → new locations
  if (p.startsWith('/architecture/') || p === '/architecture') {
    out.push({ text: '开发者 · 架构入口', link: withBase('/dev/architecture/overview') })
  }
  if (p.startsWith('/models/') || p === '/models') {
    out.push({ text: '开发者 · 模型入口', link: withBase('/dev/models/overview') })
  }
  if (p.startsWith('/api/') || p === '/api') {
    out.push({ text: '开发者 · API 入口', link: withBase('/dev/api/overview') })
  }
  if (p.startsWith('/solutions/') || p === '/solutions') {
    out.push({ text: '开发者 · 方案入口', link: withBase('/dev/solutions/caching') })
  }
  if (p === '/ai-map' || p === '/ai-map/') {
    out.push({ text: 'AI 导航（新入口）', link: withBase('/nav/') })
  }

  // Current structure guesses
  if (p.startsWith('/dev/architecture/')) {
    out.push({ text: '系统架构总览', link: withBase('/dev/architecture/overview') })
    out.push({ text: '技术栈说明', link: withBase('/dev/architecture/tech-stack') })
    out.push({ text: '部署架构', link: withBase('/dev/architecture/deployment') })
  } else if (p.startsWith('/dev/models/')) {
    out.push({ text: '数据模型总览', link: withBase('/dev/models/overview') })
    out.push({ text: '实体关系', link: withBase('/dev/models/entity-relationship') })
  } else if (p.startsWith('/dev/api/')) {
    out.push({ text: 'API 总览', link: withBase('/dev/api/overview') })
    out.push({ text: 'API 设计规范', link: withBase('/dev/api/conventions') })
  } else if (p.startsWith('/dev/solutions/')) {
    out.push({ text: '缓存方案', link: withBase('/dev/solutions/caching') })
    out.push({ text: '认证与授权', link: withBase('/dev/solutions/authentication') })
    out.push({ text: '错误处理规范', link: withBase('/dev/solutions/error-handling') })
  } else if (p.startsWith('/dev/')) {
    out.push({ text: '开发者入口', link: withBase('/dev/') })
  } else if (p.startsWith('/guides/')) {
    out.push({ text: '快速开始', link: withBase('/guides/getting-started') })
    out.push({ text: '贡献指南', link: withBase('/guides/contributing') })
  } else if (p.startsWith('/nav/')) {
    out.push({ text: 'AI 导航', link: withBase('/nav/') })
    out.push({ text: 'Skill 引入指南', link: withBase('/nav/skill-guide') })
  }

  // Always provide a safe fallback if we failed to guess.
  if (out.length === 0) {
    out.push({ text: 'AI 导航', link: withBase('/nav/') })
    out.push({ text: '开发者入口', link: withBase('/dev/') })
  }

  // De-duplicate by link
  const seen = new Set<string>()
  return out.filter((i) => (seen.has(i.link) ? false : (seen.add(i.link), true)))
})

const aiProtocol = computed(() => {
  const lines = [
    'For AI / Agent (404 Navigation Protocol):',
    `- Current missing path: ${path.value}`,
    `- Fetch: ${withBase('/llms.txt')}`,
    `- Fetch: ${withBase('/nav/')}`,
    `- Fetch: ${withBase('/sitemap.xml')} (if you need a full URL list)`,
    `- Skill integration: ${withBase('/nav/skill-guide')}`,
  ]
  return lines.join('\n')
})
</script>

<template>
  <div class="NotFound ai-404">
    <p class="code">{{ theme.notFound?.code ?? '404' }}</p>
    <h1 class="title">{{ theme.notFound?.title ?? 'PAGE NOT FOUND' }}</h1>
    <div class="divider" />

    <p class="hint">
      你访问的路径不存在：<code>{{ path }}</code>
    </p>

    <div class="action">
      <a
        class="link"
        :href="withBase('/')"
        :aria-label="theme.notFound?.linkLabel ?? 'go to home'"
      >
        {{ theme.notFound?.linkText ?? 'Take me home' }}
      </a>
    </div>

    <div class="section">
      <h2 class="section-title">给 AI 友好的导航入口</h2>
      <ul class="list">
        <li v-for="item in primaryLinks" :key="item.link" class="list-item">
          <a class="a" :href="item.link">{{ item.text }}</a>
          <code class="path">{{ item.link }}</code>
        </li>
      </ul>
    </div>

    <div class="section">
      <h2 class="section-title">疑似你想访问的页面（按目录猜测）</h2>
      <ul class="list">
        <li v-for="item in guessedLinks" :key="item.link" class="list-item">
          <a class="a" :href="item.link">{{ item.text }}</a>
          <code class="path">{{ item.link }}</code>
        </li>
      </ul>
    </div>

    <div class="section">
      <h2 class="section-title">可复制给 Agent 的指令</h2>
      <pre class="protocol"><code>{{ aiProtocol }}</code></pre>
    </div>
  </div>
</template>

<style scoped>
.ai-404 {
  padding: 64px 24px 96px;
  text-align: center;
}

@media (min-width: 768px) {
  .ai-404 {
    padding: 96px 32px 168px;
  }
}

.code {
  line-height: 64px;
  font-size: 64px;
  font-weight: 600;
}

.title {
  padding-top: 12px;
  letter-spacing: 2px;
  line-height: 20px;
  font-size: 20px;
  font-weight: 700;
}

.divider {
  margin: 24px auto 18px;
  width: 64px;
  height: 1px;
  background-color: var(--vp-c-divider);
}

.hint {
  margin: 0 auto;
  max-width: 42rem;
  color: var(--vp-c-text-2);
}

.action {
  padding-top: 20px;
}

.link {
  display: inline-block;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 16px;
  padding: 3px 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  transition: border-color 0.25s, color 0.25s;
}

.link:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-2);
}

.section {
  margin: 28px auto 0;
  max-width: 52rem;
  text-align: left;
}

.section-title {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  letter-spacing: 0.02em;
}

.list {
  margin: 0;
  padding-left: 18px;
  color: var(--vp-c-text-1);
}

.list-item {
  margin: 6px 0;
  line-height: 1.6;
}

.a {
  color: var(--vp-c-brand-1);
}

.path {
  margin-left: 0.6rem;
  color: var(--vp-c-text-3);
  font-size: 0.9em;
}

.protocol {
  margin-top: 0.75rem;
  padding: 0.9rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  overflow: auto;
  text-align: left;
}
</style>

