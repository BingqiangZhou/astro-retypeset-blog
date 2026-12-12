# 更新日志

本文件记录 **retypeset-zh** 主题的所有重要版本变更，格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 与语义化版本规范（[SemVer](https://semver.org/lang/zh-CN/)）。

## [v1.3.1] - 2026-12-12

### 移除

- **独立文章相关推荐**：移除 `RelatedPosts` 组件、`getRelatedPosts` 工具函数及相关 UI 文案，保持非合集文章文末简洁。

## [v1.3.0] - 2026-12-12

### 新增

- **窄屏浮动目录与全站回顶**：`< 1536px`（手机与常见笔记本）文章页右下角新增浮动目录按钮与半透明目录抽屉（支持当前章节高亮、点击自动收起及 `Esc`/遮罩关闭）；`BackToTopFloat` 提升至全站挂载，覆盖首页、标签、合集与搜索长列表。
- **独立文章相关推荐**：新增 `RelatedPosts` 组件，构建期按标签 IDF 权重与发布时间接近度为非合集文章纯静态推荐 4 篇延伸阅读。
- **全局搜索快捷键与排序**：新增 `SearchShortcut` 支持全站 `/` 与 `Cmd/Ctrl + K` 一键跳转并聚焦搜索框；搜索页支持「按相关性 / 按最新」排序切换，标签芯片与标签页顶部展示文章篇数。
- **技术排版与交互增强**：新增 `rehype-table-wrapper` 表格独立横向滚动容器、代码块右上角语言标签、标题锚点点击即复制完整段落链接，以及 Mermaid 图表点击灯箱放大。
- **内容质量体检脚本**：新增 `pnpm check:posts`（`scripts/check-posts.ts`），自动扫描站内断链、缺失/非 WebP 图片、CommonMark CJK 加粗标点陷阱与孤立标签；`scripts/new-post.ts` 新增 `--collection` 与 `--tag` 参数。

### 优化

- **中文阅读时长估算**：`remark-reading-time` 改为区分中文字符（300 字/分钟）与英文词（200 词/分钟），消除中文文章时长普遍虚高的问题。
- **导航、RSS 与 404**：文章页在 `< 1536px` 与无目录页面补齐智能返回按钮（支持从首页/合集/标签/搜索返回并恢复滚动位置）；首页按年分段显式标示年份；页脚补齐 RSS 入口且 Feed 写入文章 `<category>` 并剥离代码语言标签；404 页面中文化并提供返回首页、站内搜索与浏览合集入口。

### 修复

- **目录层级缩进**：文章正文 `H2–H4` 标题在目录中相对文章标题正确下沉一级缩进。
- **长代码块行号宽度**：扩大行号区域宽度并禁用选中，避免 100 行以上代码块行号拥挤。

## [v1.2.0] - 2026-12-12

### 新增

- **统一文章元信息组件**：新增 `PostMeta` 组件，统一首页、标签页、合集页与搜索页的「分类圆点 + 主标签 / 发布日期 · 阅读时长」展示样式，并默认使用首标签（`tags[0]`）作为列表分类标识。
- **精细化 Chunk 体积守卫**：在 `astro.config.ts` 中新增 `check-chunk-size` 构建插件，放行 Mermaid 按需懒加载的 `elk-*.js` 分片，同时对其他所有客户端分片保持 700 kB 体积预警。

### 优化

- **字体资源瘦身**：移除未使用的 `Snell-Black-SF`、`Snell-Bold-SF` 与 `STIX-Italic-VF` 字体文件及对应 `@font-face` 声明，精简站点静态资源与时间数字排版。
- **列表排版、对比度与交互细节**：重构首页、合集页与搜索页的标题层级、摘要行距与悬停目标（统一收敛到 `<a>` 并将置顶图标纳入链接），全站日期与阅读时长统一中文化为「更新于 / 分钟」，提升元信息对比度并移除中文伪斜体。

### 修复

- **构建告警与 HTML 规范**：将 TOC 目录的 `:target-current` 高亮规则迁至 `Head.astro` 的 `<head>` 中按需单行内联输出，消除 Vite 8 / LightningCSS 对新伪类的构建告警并避免在 `<body>` 内重复输出 `<style>`。

## [v1.1.0] - 2026-12-11

### 新增

- **文章页顶部紧凑标签**：`TagList` 新增 `compact` 样式变体，文章标签移至标题下方元信息栏，与发布日期和阅读时长同行展示，简化文末布局。
- **SEO 与结构化数据增强**：自动输出文章 / 站点 JSON-LD 结构化数据、Open Graph 文章元信息（发布/更新时间、作者、标签）与 `apple-touch-icon`，并为 404 页面添加 `noindex`。
- **打印样式与基础体验适配**：新增 `@media print` 文章打印样式，完善亮/暗模式 `color-scheme` 声明以及键盘聚焦 / 触屏设备下的代码复制按钮可见性。
- **CI 校验与缓存**：`.github/workflows/deploy.yml` 新增 `pnpm lint` 检查步骤与 `.astro` 内容存储缓存。

### 优化

- **图片渲染与 LQIP**：`rehype-image-processor` 为 Markdown 与原生 HTML 本地图片自动补充固有 `width`/`height`、`decoding="async"` 及非首图懒加载；`apply-lqip.ts` 自动跳过含透明通道的图片以避免透底。
- **字体、样式与依赖瘦身**：非衬线模式下自动裁剪未使用的 `EarlySummer` 分包 `@font-face` 规则并精简子集字体体积；首页无限滚动分片与 RSS/Atom 改用 Astro Container API 渲染，移除冗余依赖 `markdown-it` 与 `@unocss/preset-attributify`。
- **交互组件与动效性能**：Mermaid 图表按视口交叉懒加载与渲染；正文入场动效收敛至前 8 个块级元素；相册滚轮监听收窄至 `.gallery-container`；优化 `TOC`、`BackToTopFloat`、`ImageZoom`、`SoundEffect` 等组件的按需挂载与页面切换清理。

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
