# Docsite Knowledge Base — AI Agent Skill

> **你是什么？** 这是一份 AI Agent 的操作手册。读完本文件后，你将能够：
> 1. 从文档站点检索任何项目知识（架构、模型、API、方案…）
> 2. 在开发过程中主动维护和补充文档站点内容
> 3. 创建符合规范的新文档页面
> 4. 理解每类文档的效应范围和更新连锁关系

---

## 0. 站点概况

| 属性 | 值 |
|:-----|:---|
| 站点名称 | `YOUR_PROJECT_NAME Docsite` |
| 站点地址 | `https://YOUR_ORG.github.io/YOUR_REPO/` |
| 仓库地址 | `https://github.com/YOUR_ORG/YOUR_REPO` |
| 技术方案 | VitePress 1.x（静态 Markdown 站点生成器） |
| 部署方式 | GitHub Actions → GitHub Pages（push main 自动部署） |

### 文件树

```
YOUR_REPO/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts              # 站点配置（导航、侧边栏、sitemap）
│   │   └── theme/
│   │       ├── index.ts            # 主题扩展入口
│   │       └── ArticleMetadata.vue # 文章元信息组件
│   ├── public/
│   │   ├── llms.txt                # LLM 结构化索引
│   │   └── logo.svg                # 站点 Logo
│   ├── index.md                    # 首页
│   ├── nav/
│   │   └── index.md                # AI 导航（意图映射表，主入口）
│   ├── resources/
│   │   └── index.md                # 资源总览（面向使用者）
│   ├── dev/                        # 开发者文档（维护者入口）
│   │   ├── index.md
│   │   ├── architecture/
│   │   │   ├── overview.md
│   │   │   ├── tech-stack.md
│   │   │   └── deployment.md
│   │   ├── models/
│   │   │   ├── overview.md
│   │   │   └── entity-relationship.md
│   │   ├── api/
│   │   │   ├── overview.md
│   │   │   └── conventions.md
│   │   └── solutions/
│   │       ├── caching.md
│   │       ├── authentication.md
│   │       └── error-handling.md
│   ├── guides/                     # 开发指南
│   │   ├── getting-started.md
│   │   ├── coding-standards.md
│   │   └── git-workflow.md
│   ├── changelog/
│   │   └── index.md                # 变更日志
│   └── tags/
│       └── index.md                # 标签索引
├── skill.md                        # ← 你正在读的这个文件
├── package.json
├── .gitignore
├── README.md
└── .github/workflows/deploy.yml    # 自动部署
```

---

## 1. 知识检索 — 怎样查找信息

### 1.1 检索流程（按优先级执行）

```
Step 1  →  获取 {SITE}/llms.txt             ← 全量索引，关键词+摘要+路径
Step 2  →  若有明确意图，获取 {SITE}/nav/index.html  ← 意图→页面 直达映射
Step 3  →  根据路径，获取目标文档 HTML
Step 4  →  兜底：web_search "site:YOUR_ORG.github.io/YOUR_REPO 关键词"
```

> `{SITE}` = `https://YOUR_ORG.github.io/YOUR_REPO`

### 1.2 快捷路径表

直接拼接 `{SITE}` + 下表路径即可获取：

| 需要查找 | 路径 |
|:---------|:-----|
| 系统架构 | `/dev/architecture/overview.html` |
| 技术栈 | `/dev/architecture/tech-stack.html` |
| 部署架构 | `/dev/architecture/deployment.html` |
| 数据模型（表/字段） | `/dev/models/overview.html` |
| 实体关系（ER 图） | `/dev/models/entity-relationship.html` |
| API 端点列表 | `/dev/api/overview.html` |
| API 设计规范 | `/dev/api/conventions.html` |
| 环境搭建/快速开始 | `/guides/getting-started.html` |
| 编码规范 | `/guides/coding-standards.html` |
| Git 工作流 | `/guides/git-workflow.html` |
| 缓存方案 | `/dev/solutions/caching.html` |
| 认证与授权 | `/dev/solutions/authentication.html` |
| 错误处理 | `/dev/solutions/error-handling.html` |
| 变更日志 | `/changelog/index.html` |
| 标签索引 | `/tags/index.html` |
| LLM 索引 | `/llms.txt` |
| 意图映射 | `/nav/index.html` |
| Sitemap | `/sitemap.xml` |

### 1.3 检索脚本

当你需要查询知识时，可直接使用以下命令：

```bash
# 获取全量索引（推荐首步）
curl -s "https://YOUR_ORG.github.io/YOUR_REPO/llms.txt"

# 获取指定文档
curl -s "https://YOUR_ORG.github.io/YOUR_REPO/dev/architecture/overview.html"

# 如果有 web_fetch 工具（Cursor / MCP 环境）
web_fetch("https://YOUR_ORG.github.io/YOUR_REPO/llms.txt")
```

---

## 2. 文档分类与效应 — 每类文档做什么、影响什么

每类文档不是孤立的，变更一处会连锁影响其他文档。以下是完整的 **效应矩阵**：

### 2.1 分类说明

| 分类 | 目录 | 核心内容 | 谁读它 | 效应范围 |
|:-----|:-----|:---------|:-------|:---------|
| **架构设计** | `dev/architecture/` | 系统分层、技术选型、部署拓扑 | 全员 + AI | 变更后影响：dev/api/、dev/models/、dev/solutions/、guides/ |
| **数据模型** | `dev/models/` | 表结构、字段定义、ER 图、索引 | 后端 + DBA + AI | 变更后影响：dev/api/overview、dev/solutions/caching |
| **API 文档** | `dev/api/` | 端点列表、请求响应、设计规范 | 前端 + 后端 + AI | 变更后影响：dev/models/（如有新字段） |
| **开发指南** | `guides/` | 环境搭建、编码规范、Git 流程 | 新人 + AI | 独立性高，一般不连锁 |
| **技术方案** | `dev/solutions/` | 缓存、认证、错误处理等方案 | 架构师 + 后端 + AI | 变更后影响：dev/api/conventions、dev/architecture/ |
| **变更日志** | `changelog/` | 时间线变更记录 | 全员 + AI | 每次文档变更都必须追加 |
| **标签索引** | `tags/` | 按标签分类的快捷入口 | AI | 新增文档时必须同步更新 |
| **AI 导航** | `nav/index.md` | 意图→页面路由表 | AI | 新增页面时必须同步更新 |
| **LLM 索引** | `public/llms.txt` | 文档摘要+关键词+路径 | AI | 新增文档时必须同步更新 |

### 2.2 连锁更新矩阵

当你做了左列的变更，**必须**同步更新右列所有文档：

| 你的变更 | 必须更新（P0 立即） | 应当检查（P1 后续） |
|:---------|:--------------------|:--------------------|
| 新增数据库表/字段 | `dev/models/overview.md` `dev/models/entity-relationship.md` | `dev/api/overview.md`（如有对应 API） |
| 新增 API 端点 | `dev/api/overview.md` | `dev/models/overview.md`（如引入新字段） |
| 变更 API 响应格式 | `dev/api/overview.md` `dev/api/conventions.md` | `dev/solutions/error-handling.md` |
| 变更认证逻辑 | `dev/solutions/authentication.md` | `dev/api/overview.md`（认证标记） |
| 变更缓存策略 | `dev/solutions/caching.md` | `dev/architecture/overview.md` |
| 变更错误码 | `dev/solutions/error-handling.md` | `dev/api/conventions.md` |
| 升级技术栈依赖 | `dev/architecture/tech-stack.md` | `guides/getting-started.md`（版本要求） |
| 变更部署方式 | `dev/architecture/deployment.md` | `dev/architecture/overview.md` |
| 架构级重构 | `dev/architecture/overview.md` + **所有关联** | 全站审查 |
| 新增任何文档页面 | `nav/index.md` `llms.txt` `tags/index.md` `config.mts`(sidebar) | `changelog/index.md` |
| 任何文档修改 | `changelog/index.md`（追加记录） | — |

---

## 3. 文档格式规范 — 每篇文档必须长什么样

### 3.1 Frontmatter（必须）

每篇 `.md` 文件头部必须包含 YAML frontmatter：

```yaml
---
title: 文档标题（简洁准确，不超过 20 字）
tags: ['分类标签1', '分类标签2']
---
```

可选字段：

```yaml
---
title: 文档标题
tags: ['architecture', 'system-design']
author: 作者名
updated: 2026-02-25
---
```

### 3.2 正文结构（必须遵循）

```markdown
---
title: 标题
tags: ['tag1', 'tag2']
---

# 标题（与 frontmatter title 一致）

> 一句话说明本文档解决什么问题、包含什么内容。

## 章节 1

（使用表格、代码块、列表呈现结构化信息。避免大段散文。）

## 章节 2

...

## 关联文档

- [相关文档A](/path/to/a) — 一句话说明关联关系
- [相关文档B](/path/to/b) — 一句话说明关联关系
```

**强制规则**：

1. **H1 唯一** — 每篇文档只有一个 `#` 标题
2. **关联文档** — 末尾必须有 `## 关联文档` 区域，列出相关文档链接
3. **结构优先** — 优先使用 **表格**（对比/列表数据）、**代码块**（配置/命令/示例）、**层级标题**（H2/H3）
4. **避免废话** — 不写"本节介绍了…"、"下面我们来看…"，直接给信息
5. **关键词密度** — 在描述中自然包含关键术语，利于 RAG 匹配

### 3.3 各分类文档模板

#### architecture/*.md 模板

```markdown
---
title: [系统架构总览 / 技术栈说明 / 部署架构]
tags: ['architecture', '其他标签']
---

# 标题

> 一句话概述。

## 概览图 / 总览表

（ASCII 架构图 或 总览表格）

## 详细说明

### 子模块/子话题 A

（表格 + 文字说明）

### 子模块/子话题 B

...

## 关联文档

- [链接](/path) — 关系说明
```

#### models/*.md 模板

````markdown
---
title: [模型总览 / 实体关系]
tags: ['models', 'database']
---

# 标题

> 一句话概述。

## 实体列表 / ER 图

（表格列出所有实体，或 ASCII ER 图）

## [实体名] 模型

```sql
CREATE TABLE table_name ( ... );
```

| 字段 | 类型 | 约束 | 说明 |
|:-----|:-----|:-----|:-----|
| ... | ... | ... | ... |

## 命名约定 / 索引策略

（规则表格）

## 关联文档

- [链接](/path) — 关系说明
````

#### api/*.md 模板

```markdown
---
title: [API 总览 / API 设计规范]
tags: ['api', '其他标签']
---

# 标题

> 一句话概述。

## Base URL / 认证方式

（代码块 + 简要说明）

## 端点列表

### [模块名] (`/path`)

| 方法 | 路径 | 说明 | 认证 |
|:-----|:-----|:-----|:-----|
| `GET` | `/path` | 描述 | 是/否 |

### 请求/响应示例

（JSON 代码块）

## 关联文档

- [链接](/path) — 关系说明
```

#### solutions/*.md 模板

```markdown
---
title: [缓存方案 / 认证与授权 / 错误处理规范]
tags: ['solutions', '其他标签']
---

# 标题

> 一句话概述。

## 方案概览

（架构图 或 流程图 — ASCII）

## 详细设计

### 设计点 A

（表格 + 代码块 + 说明）

### 设计点 B

...

## 关联文档

- [链接](/path) — 关系说明
```

#### guides/*.md 模板

```markdown
---
title: [快速开始 / 编码规范 / Git 工作流]
tags: ['guides', '其他标签']
---

# 标题

> 一句话概述。

## 前置要求 / 总览

（表格列出工具、版本等）

## 步骤 / 规则

### 1. 第一步 / 规则一

（命令代码块 + 说明）

### 2. 第二步 / 规则二

...

## 关联文档

- [链接](/path) — 关系说明
```

---

## 4. 操作脚本 — 具体怎么做

以下是你在维护文档时会用到的完整脚本。

### 4.1 克隆文档仓库

```bash
cd ..
git clone https://github.com/YOUR_ORG/YOUR_REPO.git
cd YOUR_REPO
npm install
```

### 4.2 本地预览

```bash
npm run dev
# 浏览器打开 http://localhost:5173/YOUR_REPO/
```

### 4.3 新增文档页面（完整流程）

假设要在 `dev/solutions/` 下新增 `rate-limiting.md`：

**Step 1** — 创建文档文件（遵循 §3 格式规范）
**Step 2** — 更新 `config.mts` 侧边栏 → `items` 数组追加条目
**Step 3** — 更新 `nav/index.md` → 表格添加意图行 + JSON 添加键值对
**Step 4** — 更新 `llms.txt` → 对应分类下添加条目
**Step 5** — 更新 `tags/index.md` → 对应标签下添加链接
**Step 6** — 更新 `changelog/index.md` → `[Unreleased]` 下添加记录
**Step 7** — 提交推送

```bash
git add -A
git commit -m "docs(dev/solutions): add rate-limiting strategy"
git push
```

### 4.4 修改现有文档

```bash
# 1. 编辑目标文件
# 2. 检查连锁更新（参考 §2.2 连锁更新矩阵）
# 3. 更新 changelog
# 4. 提交推送
git add -A
git commit -m "docs(models): update user table — add phone field"
git push
```

### 4.5 构建与验证

```bash
npm run build
cat docs/.vitepress/dist/sitemap.xml  # 检查新页面是否在 sitemap 中
```

### 4.6 Commit Message 规范

```
docs(<scope>): <description>
```

scope: `architecture` | `models` | `api` | `guides` | `solutions` | `index` | `config`

---

## 5. 集成方式

### 在 Cursor 项目中使用

在项目中创建 `.cursor/rules/docsite.mdc`：

```markdown
---
description: 项目文档站点知识库
globs:
alwaysApply: true
---

请阅读项目根目录的 skill.md 文件，了解如何访问和维护项目知识库。

核心规则：
1. 需要查找架构、模型、API、编码规范等信息时，先读取 {SITE}/llms.txt 建立索引，再获取目标文档
2. 开发过程中涉及架构、模型、API 等变更时，必须按 skill.md 中的连锁更新矩阵同步更新文档
3. 文档仓库地址：https://github.com/YOUR_ORG/YOUR_REPO
```

### 多项目共享

```
your-org/
├── project-frontend/       → skill.md (指向同一 docsite)
├── project-backend/        → skill.md
├── project-database/       → skill.md
└── project-docsite/        ← 文档站点仓库
```

---

## 6. 占位符替换

全局搜索替换：

| 占位符 | 替换为 | 示例 |
|:-------|:-------|:-----|
| `YOUR_PROJECT_NAME` | 项目名称 | `EvoMap` |
| `YOUR_ORG` | GitHub 组织/用户名 | `myorg` |
| `YOUR_REPO` | 文档站点仓库名 | `evomap-docsite` |

一键替换脚本：

```bash
PROJECT_NAME=${1:?用法: $0 PROJECT_NAME ORG REPO}
ORG=${2:?}; REPO=${3:?}
for f in skill.md README.md docs/.vitepress/config.mts docs/index.md docs/public/llms.txt; do
  [ -f "$f" ] && sed -i "s/YOUR_PROJECT_NAME/$PROJECT_NAME/g; s/YOUR_ORG/$ORG/g; s/YOUR_REPO/$REPO/g" "$f"
done
echo "Done → https://$ORG.github.io/$REPO/"
```
