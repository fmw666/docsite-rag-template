---
title: 贡献指南（新增页面/维护索引）
description: 如何新增文档页面、如何维护索引、以及提交规范
tags: ['guides', 'contributing']
---

# 贡献指南（新增页面/维护索引）

> 目标：让“新增一篇页面/一次结构性改动”变成可重复、可审查、可回归的流程。

## 你要新增哪一种？

- **新增开发者文档**：新增 `docs/dev/...`，并同步 `nav/`、`llms.txt`、`tags`
- **新增导航页面**：新增 `docs/nav/...`，并同步 `config.mts` 与 `llms.txt`
- **新增指南页面**：新增 `docs/guides/...`，并同步侧边栏与 `llms.txt`（可选）

---

## 新增页面（推荐流程）

1. **创建页面文件**
   - 开发者文档：`docs/dev/<category>/<name>.md`
   - 导航页：`docs/nav/<name>.md`
   - 指南页：`docs/guides/<name>.md`

2. **更新侧边栏**
   - 在 `docs/.vitepress/config.mts` 中把新页面加入对应 sidebar

3. **更新 AI 导航（如适用）**
   - 在 `docs/nav/index.md` 的意图表与 JSON 索引中加入新入口

4. **更新 `llms.txt`**
   - 在 `docs/public/llms.txt` 对应分类加入条目（标题 + 摘要 + 关键词）

5. **更新标签索引**
   - 在 `docs/tags/index.md` 增加入口（如需要）

6. **更新变更日志**
   - 在 `docs/changelog/index.md` 的 `[Unreleased]` 追加记录

---

## 质量标准（最重要）

一条“好资源”应该满足：

- **可判断**：一句话就知道适不适合我
- **可行动**：有明确链接与下一步
- **有边界**：写清楚限制/不适用场景
- **可维护**：标签一致，结构一致

---

## 提交规范（建议）

- 只改文档：`docs(<scope>): ...`
`scope` 建议：`nav` / `dev` / `guides` / `index` / `config`

示例：

- `docs(nav): add skill integration guide`
- `docs(dev/models): update entity relationship`
