---
title: 写作、合集与部署指南
published: 2026-01-02
description: 介绍如何新建文章、配置体裁与标签、创建文章合集、格式化中英文间距以及部署到 GitHub Pages。
category: 实践记录
tags:
  - 效率工具
  - 内容创作
  - Astro
collection: getting-started
collectionOrder: 2
toc: true
abbrlink: writing-guide
---

本文配合[《欢迎使用 retypeset-zh：排版与扩展语法演示》](/posts/hello-world/)组成示例合集，你可以在页面顶部与底部体验合集目录、上下篇跳转、反向引用与延伸阅读效果。

## 新建文章

所有文章存放在 `src/content/posts/` 目录下，推荐使用内置脚手架命令创建：

```bash
pnpm new-post my-first-post --category 实践记录 --tag 效率工具,Astro
```

Frontmatter 常用字段说明：

- `title`（必填）：文章标题，将渲染为页面 `<h1>`，因此**正文不要再写一级标题 `#`**
- `published`（必填）：发布日期，格式 `YYYY-MM-DD`
- `description`（必填）：一句话摘要，长度限制 `1~300` 字符，用于列表预览、SEO 与 OG 卡片
- `category`（必填）：内容体裁，单选且受控于 `src/taxonomy.ts`（默认提供 `学习笔记`、`见闻纪要`、`工具评测`、`实践记录`、`日志随笔`、`优质转载`）
- `tags`（必填）：主题标签数组（至少 1 个），支持「核心主题锚点 + 自由发散标签」两层结构：核心主题自动生成 `/tags/<主题>/` 聚合落地页，发散标签直达 `/search/?tag=<标签>` 多维筛选
- `abbrlink`（可选）：自定义文章 URL 路径（仅限小写字母、数字和连字符）
- `pin`（可选）：首页置顶权重（`0~99`，越大越靠前）
- `draft`（可选）：设为 `true` 时仅在本地开发模式可见，生产构建自动忽略
- `toc`（可选）：是否显示文章目录，默认跟随 `src/config.ts`

你可以在 `src/taxonomy.ts` 中自由调整体裁列表、推荐核心主题（及其简介）与常用术语拼写提示。

---

## 组织合集（Collections）

合集用于将多篇相关文章整理为连载或专题：

1. 在 `src/content/collections/` 下新建 `<slug>.md`（文件名仅限小写字母、数字和连字符），例如 `my-series.md`：

```yaml
---
title: 我的专栏
description: 合集简介（不超过 300 字）
status: ongoing     # ongoing（更新中）| completed（已完结）
sort: asc           # asc | desc
numbered: true      # 是否显示章节编号
startFromZero: false
pin: 0              # 合集页置顶权重（0-99）
---
```

2. 在归属文章的 Frontmatter 中加入 `collection: my-series`（可选填 `collectionOrder: 1` 指定固定章节序号）。

---

## 图片与排版工具

- **静态图片**：建议放在 `public/assets/images/` 下并转为 WebP 格式；构建时会自动注入固有宽高与懒加载属性，避免布局偏移。
- **中英文间距格式化**：运行 `pnpm format-posts` 可一键修正全部文章的中英文标点与空格（脚本会自动保护链接 URL 不被破坏）。
- **内容体检**：运行 `pnpm check:posts` 可自动检查体裁/标签合规（禁止体裁词误入标签、非法路径字符、大小写冲突与术语拼写提示）、摘要长度、正文 H1 误用、站内断链、本地图片存在性与 WebP 格式，以及 CJK 加粗标点陷阱；附加 `--orphans` 还可巡检 `public/assets/` 中的孤立无引用资源。

---

## 清理示例并开始使用

当你熟悉上述用法后，可以直接删除以下示例文件：

- `src/content/posts/hello-world.md`
- `src/content/posts/writing-guide.md`
- `src/content/collections/getting-started.md`

然后修改 `src/config.ts` 和 `src/content/about/about.md`，推送到自己的 GitHub 仓库即可完成部署。
