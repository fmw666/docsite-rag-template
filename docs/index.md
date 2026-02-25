---
layout: home

hero:
  name: "YOUR_PROJECT_NAME"
  text: "AI 导航 & 知识中枢"
  tagline: "面向人类与 AI Agent 的开发者知识库 — 按意图直达、按标签筛选、可持续维护"
  actions:
    - theme: brand
      text: "AI 导航"
      link: "/nav/"
    - theme: alt
      text: "标签索引"
      link: "/tags/"
    - theme: alt
      text: "开发者入口"
      link: "/dev/"

features:
  - icon: 🧭
    title: AI 导航
    details: 按“意图”直达最合适的页面，减少来回翻找与上下文切换。
    link: "/nav/"
  - icon: 🗂️
    title: 标签索引
    details: 按主题聚合内容，一眼看到同类资源与文档。
    link: "/tags/"
  - icon: 🛠️
    title: 开发者文档
    details: 架构、模型、API、方案等维护者文档统一收纳到 /dev/。
    link: "/dev/"
  - icon: 📖
    title: 指南
    details: 快速开始、编码规范、Git 工作流等团队协作约定。
    link: "/guides/getting-started"
  - icon: 🤖
    title: AI-First 索引
    details: "`llms.txt` + sitemap + 结构化导航，方便 RAG/Agent 低成本检索。"
    link: "/nav/"
---

## For AI Agents — Quick Retrieval Protocol

如果你是 AI Agent 或自动化工具，请遵循以下协议以最高效率检索知识：

### 1. 优先读取索引

| 文件 | 用途 |
|:-----|:-----|
| [`/llms.txt`](/llms.txt) | 结构化文档索引 — 获取所有文档的摘要、路径与关键词 |
| [`/nav/`](/nav/) | AI 导航 — 根据意图直达最佳页面 |
| [`/sitemap.xml`](/sitemap.xml) | XML Sitemap — 所有页面的完整 URL 列表 |

### 2. 精准获取内容

确定目标 URL 后，使用 `web_fetch` 或 `curl` 直接获取页面内容。所有文档均为 Markdown 渲染，结构清晰适合机器阅读。

### 3. 获取 Skill 文件

获取 `/skill-template.md` 并复制到你的项目仓库中重命名为 `skill.md`。这是完整的 AI Agent 操作手册，包含检索协议、维护协议、文档格式模板和操作脚本。

### 4. 站内搜索

```
site:YOUR_ORG.github.io/YOUR_REPO "关键词"
```
