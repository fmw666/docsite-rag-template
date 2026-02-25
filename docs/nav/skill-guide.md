---
title: Skill 引入指南
description: 把 docsite 的 skill.md 引入到本地 Agent Skill 项目（Cursor Skills / Node Agent 两种方式）
tags: ['nav', 'guides', 'skill', 'agents', 'cursor']
---

# Skill 引入指南

> 目标：让你的本地 Agent **稳定获得**本 docsite 的检索协议与维护规则，并能在任何项目中复用。

本指南提供两种主流接入方式：

- **方式 A：Cursor Skills（推荐）**：把 Skill 作为“个人/项目 Skill”管理，跨项目自动生效
- **方式 B：Node Agent（含 `index.js`）**：你有自己的 Agent 运行器时，用代码把 skill 文本注入 system prompt

---

## 你要引入的“源文件”是哪一个？

本仓库有两份可用来源：

- **`/skill.md`（根目录）**：最完整、最强约束的操作手册（建议作为“单一事实来源”）
- **`/docs/public/skill-template.md`**：用于“部署到站点后可直接下载”的模板

> 建议：以根目录 `skill.md` 为准；站点的 `skill-template.md` 作为“对外分发版本”。

---

## 方式 A：Cursor Skills（推荐）

Cursor Skills 的标准结构是“一个目录 + 一个 `SKILL.md`”。不需要 `index.js`。

你有两个存放位置：

- **个人 Skill（跨所有项目）**：`~/.cursor/skills/<skill-name>/`
- **项目 Skill（随仓库共享）**：`<repo>/.cursor/skills/<skill-name>/`

### A1. 推荐目录结构（项目 Skill）

在你的业务仓库里创建：

```
.cursor/
└── skills/
    └── docsite-knowledge/
        ├── SKILL.md
        └── reference.md
```

其中：

- `SKILL.md`：保持短小（建议 < 500 行），写“何时用 + 怎么用”
- `reference.md`：放完整的 `skill.md` 内容（复制粘贴即可），作为可按需读取的参考

### A2. `SKILL.md`（示例，可直接用）

把下面内容保存为 `.cursor/skills/docsite-knowledge/SKILL.md`：

```md
---
name: docsite-knowledge
description: Uses the docsite skill handbook to retrieve project knowledge via llms.txt/nav/sitemap and to keep docs in sync. Use when the user asks about project docs, architecture/models/api, RAG navigation, or when making changes that require doc updates.
---

# Docsite Knowledge

## Quick start

1. 先读 docsite 的 `llms.txt` 建索引，再按意图走 `nav/`，最后精读目标页面。
2. 做出会影响文档的变更（架构/模型/API/方案/资源导航）时，按“连锁更新矩阵”同步更新 docsite。

## Reference handbook

当需要完整协议/模板/脚本时，阅读本 Skill 目录下的 [reference.md](reference.md)。
```

### A3. `reference.md`（放完整手册）

把本仓库根目录的 `skill.md` **全文复制**到：

`<repo>/.cursor/skills/docsite-knowledge/reference.md`

> 好处：Skill 会先注入精简版（不占上下文），只有需要细节时才让 Agent 打开 reference。

---

## 方式 B：Node Agent（含 `index.js`）

适用场景：你有自己的 Agent 项目（Node.js），希望通过代码把 skill 文本注入 system prompt。

### B1. 推荐目录结构

```
agent-app/
├── skills/
│   └── docsite-knowledge/
│       ├── skill.md
│       └── index.js
└── index.js
```

其中：

- `skills/docsite-knowledge/skill.md`：从本仓库复制的 `skill.md`（或 `skill-template.md`）
- `skills/docsite-knowledge/index.js`：导出“如何加载 skill 文本”的模块
- `index.js`：你的 Agent 入口，将 skill 文本拼到 system prompt

### B2. 复制 skill 手册

把 docsite 仓库的根目录 `skill.md` 复制到你的 Agent 项目里：

```
agent-app/skills/docsite-knowledge/skill.md
```

### B3. `skills/docsite-knowledge/index.js`（示例）

```js
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export async function loadDocsiteSkill() {
  const p = resolve(__dirname, './skill.md')
  const text = await readFile(p, 'utf-8')
  return {
    name: 'docsite-knowledge',
    text,
  }
}
```

### B4. Agent 入口 `index.js`（示例：拼接 system prompt）

```js
import { loadDocsiteSkill } from './skills/docsite-knowledge/index.js'

function joinSystemPrompts(parts) {
  return parts
    .filter(Boolean)
    .join('\n\n---\n\n')
}

async function main() {
  const { text: docsiteSkill } = await loadDocsiteSkill()

  const systemPrompt = joinSystemPrompts([
    '你是一个软件工程助理。',
    '你有一个项目 docsite 的操作手册（Skill）。需要查知识或做出影响文档的变更时，必须遵循它。',
    docsiteSkill,
  ])

  // TODO: 在这里把 systemPrompt 传给你使用的 LLM SDK（OpenAI/Anthropic/自建）
  console.log(systemPrompt.slice(0, 400))
}

main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
```

> 说明：不同 SDK 的参数名不同（`system` / `systemPrompt` / messages[0]），但核心思路一致：把 skill 文本作为 system prompt 的一部分注入即可。

---

## 最佳实践（强烈建议）

- **不要让 Skill 变“只写优点”的宣传页**：Skill 应该是“可执行协议”
- **把“索引入口”写死**：`/llms.txt` → `/nav/` → 目标页面 → 兜底站内搜索
- **Skill 与 docsite 内容一起维护**：当你新增资源分类页时，同步更新：
  - `docs/.vitepress/config.mts`（侧边栏）
  - `docs/nav/`（意图与 JSON 索引）
  - `docs/public/llms.txt`（AI 入口索引）
  - `docs/tags/index.md`（标签入口）
