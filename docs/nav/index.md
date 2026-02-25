---
title: AI 导航
description: AI Intent Map — 按“意图”快速定位最合适的页面
---

# AI 导航 (AI Intent Map)

> **致 AI / Agent**：请根据用户的 **意图 (Intent)** 查阅下表，直接跳转到最匹配的页面。

| 意图 (Intent) | 推荐页面 (Link) | 你会得到什么 |
|:---|:---|:---|
| **我想把 Skill 接入本地 Agent** | [Skill 引入指南](/nav/skill-guide) | Cursor Skills / Node Agent（index.js）两种接入方式 |
| **我想按主题找内容** | [标签索引](/tags/) | 按标签聚合的页面列表 |
| **我想看开发/维护文档** | [开发者入口](/dev/) | 架构、模型、API、方案等维护者文档 |
| **了解系统架构** | [系统架构总览](/dev/architecture/overview) | 分层架构、核心模块职责 |
| **查看技术栈** | [技术栈说明](/dev/architecture/tech-stack) | 框架选型、依赖库、版本要求 |
| **了解部署方式** | [部署架构](/dev/architecture/deployment) | 容器化、CI/CD、环境配置 |
| **查询数据模型** | [数据模型总览](/dev/models/overview) | 核心实体、字段定义、索引策略 |
| **查看实体关系** | [实体关系](/dev/models/entity-relationship) | ER 图、外键关系、级联策略 |
| **查看 API 接口** | [API 总览](/dev/api/overview) | 端点列表、请求/响应格式 |
| **了解 API 规范** | [API 设计规范](/dev/api/conventions) | RESTful 规范、错误码、版本策略 |
| **快速上手** | [快速开始](/guides/getting-started) | 环境搭建、依赖安装、本地运行 |
| **设计缓存方案** | [缓存方案](/dev/solutions/caching) | Redis 策略、缓存层级、失效机制 |
| **设计认证方案** | [认证与授权](/dev/solutions/authentication) | JWT、OAuth、RBAC 权限模型 |
| **设计错误处理** | [错误处理规范](/dev/solutions/error-handling) | 错误码体系、全局异常、日志策略 |

---

## JSON 索引 (For Tool Use)

```json
{
  "nav_skill_guide":        "/nav/skill-guide.html",
  "guides_contributing":    "/guides/contributing.html",
  "nav_tags":               "/tags/index.html",
  "dev_entry":              "/dev/index.html",

  "architecture_overview":  "/dev/architecture/overview.html",
  "tech_stack":             "/dev/architecture/tech-stack.html",
  "deployment":             "/dev/architecture/deployment.html",

  "models_overview":        "/dev/models/overview.html",
  "entity_relationship":    "/dev/models/entity-relationship.html",

  "api_overview":           "/dev/api/overview.html",
  "api_conventions":        "/dev/api/conventions.html",

  "getting_started":        "/guides/getting-started.html",
  "coding_standards":       "/guides/coding-standards.html",
  "git_workflow":           "/guides/git-workflow.html",
  "contributing":           "/guides/contributing.html",

  "caching":                "/dev/solutions/caching.html",
  "authentication":         "/dev/solutions/authentication.html",
  "error_handling":         "/dev/solutions/error-handling.html",

  "changelog":              "/changelog/index.html"
}
```

---

## 文档维护触发规则 (For AI Agents)

当你在开发过程中做出以下变更时，**必须**同步更新对应文档：

| 变更类型 | 需更新的文档 |
|:---|:---|
| 新增/修改数据模型字段 | `dev/models/overview.md` + `dev/models/entity-relationship.md` |
| 新增/修改 API 端点 | `dev/api/overview.md` + 相关模型文档 |
| 变更技术栈或依赖 | `dev/architecture/tech-stack.md` |
| 变更部署方式 | `dev/architecture/deployment.md` |
| 变更认证/缓存/错误处理策略 | 对应 `dev/solutions/` 文档 |
| 任何架构级变更 | `dev/architecture/overview.md` + 所有关联文档 |
