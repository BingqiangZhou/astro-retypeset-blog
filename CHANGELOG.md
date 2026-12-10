# 更新日志

本文件记录 **retypeset-zh** 主题的所有重要版本变更，格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 与语义化版本规范（[SemVer](https://semver.org/lang/zh-CN/)）。

## [v1.0.1] - 2026-12-10

### 优化

- **依赖全面升级**：升级 21 个核心与开发依赖，包含 `mermaid` 12、`unocss` 66.14、`@antfu/eslint-config` 10、`eslint` 10.16、`eslint-plugin-astro` 3.2、`@types/node` 26、`astro-og-canvas` 0.13.3、`sanitize-html` 2.18、`sharp` 0.35.6、`node-html-parser` 9.0.17、`unist-util-visit` 5.2 等（`katex` 与 `typescript` 按上游 peer 依赖继续保持 `0.16.x` / `6.0.x`）。
- **CI 环境对齐**：将 `.github/workflows/deploy.yml` 中的 Node.js 版本由固定 `22` 调整为动态跟踪最新 LTS（`lts/*`）。
- **代码规范统一**：按 `@antfu/eslint-config` v10 新增的 `antfu/reasonable-newline` 规则统一全仓代码换行格式。

## [v1.0.0] - 2026-12-10

**retypeset-zh** 首个独立主题版本正式发布——基于 [Astro 7](https://astro.build/) 与 [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset) 深度定制的极简中文个人博客主题。

### 核心特性

- **纯中文极简排版**：彻底移除多语言路由与配置冗余，专注中文阅读排印，内置亮色 / 暗色双色主题（oklch 色彩体系）、中英文排版字体与轻量切换动效。
- **合集体系（Collections）**：新增 `src/content/collections/` 内容集合，支持专题合集列表、连载状态（更新中 / 已完结）、自定义章节排序与编号、合集置顶以及文章内顶部/底部章节导航。
- **静态全文检索**：集成 [Pagefind](https://pagefind.app/)，在搜索页无缝整合关键词全文搜索与标签联合筛选。
- **轻量高性能架构**：
  - 首页默认仅服务端渲染最近 30 篇文章，其余文章按 30 篇/片静态分片无限滚动加载，并支持返回时恢复滚动位置与锚点；
  - 运行时动态 View Transitions（避免给全量列表项内联 `<style>` 造成 HTML 膨胀）；
  - 构建期自动生成图片 LQIP 模糊占位（`scripts/apply-lqip.ts`）。
- **写作增强与分发**：
  - Shiki 双色代码高亮（`github-light` / `github-dark`）与一键复制；
  - KaTeX 数学公式、Mermaid 图表、自定义提示框（`:::note/tip/important/warning/caution`）与阅读时长统计；
  - 构建期自动生成文章 OG 分享卡片（`astro-og-canvas`）、RSS / Atom 订阅、Sitemap 与 `robots.txt`；
  - 内置 `pnpm new-post` 新建文章脚手架与 `pnpm format-posts` 中英文间距/标点格式化工具。
- **开箱即用**：内置 2 篇示例文章、1 个示例合集、通用关于页模板，以及自动部署到 GitHub Pages 的 `.github/workflows/deploy.yml`。

### 快速获取本版本

- 在模板仓库主页点击 **Use this template → Create a new repository** 一键建库；或
- 直接下载本 Release 底部的 **`Source code (zip)`** 解压使用；或
- 使用 Git 拉取本稳定版本：
  ```bash
  git clone -b v1.0.0 --depth 1 https://github.com/BingqiangZhou/astro-retypeset-blog.git my-blog
  ```
