# retypeset-zh

[![Release](https://img.shields.io/github/v/release/BingqiangZhou/bingqiangzhou.github.io?label=retypeset-zh)](https://github.com/BingqiangZhou/bingqiangzhou.github.io/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

一个基于 [Astro 7](https://astro.build/) 的极简中文个人博客主题，深度定制自 [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset)。

本分支（`retypeset-zh`）为**纯净主题模板**，不含任何个人文章、配图与历史记录，可直接拉取并部署为你的个人博客。

> 在线效果预览：<https://bingqiangzhou.github.io/> · [版本发布（Releases）](https://github.com/BingqiangZhou/bingqiangzhou.github.io/releases) · [更新日志（CHANGELOG）](./CHANGELOG.md)

## 特性

- **纯中文极简排版**：移除多语言冗余，专注中文阅读排印，内置亮色 / 暗色双色主题（oklch 色彩体系）与柔和的切换动效
- **合集体系（Collections）**：支持专题合集、章节编号、置顶排序与文章内上下篇导航（`src/content/collections/`）
- **静态全文检索**：集成 [Pagefind](https://pagefind.app/)，内置站内关键词搜索与标签联合筛选
- **轻量高性能**：首页分片无限滚动 + 动态 View Transitions + 构建期 LQIP 图片模糊占位，文章多到数百篇依然保持轻快
- **写作体验增强**：支持 Shiki 双色代码高亮与一键复制、KaTeX 数学公式、Mermaid 图表、自定义提示框（`:::note/tip/important/warning/caution`）与阅读时长统计
- **开箱即用的分发支持**：自动生成 OG 分享卡片（`astro-og-canvas`）、RSS / Atom 订阅、Sitemap 与 `robots.txt`

## 快速开始

环境要求：**Node.js 22+**、[pnpm](https://pnpm.io/) 10。

### 1. 获取主题模板

> **提示**：请使用以下方式**仅拉取 `retypeset-zh` 分支**，不要直接 Fork 主仓库（主仓库 `main` 分支包含作者的个人文章与大体积历史记录）。

**方式一：Git 单分支浅克隆（推荐）**

```bash
git clone -b retypeset-zh --single-branch --depth 1 https://github.com/BingqiangZhou/bingqiangzhou.github.io.git my-blog
cd my-blog
```

初始化为你自己的新 Git 仓库（Windows PowerShell 请将 `rm -rf .git` 替换为 `Remove-Item -Recurse -Force .git`）：

```bash
rm -rf .git
git init -b main
```

**方式二：使用 degit 一键拉取（无需手动删 `.git`）**

```bash
npx degit BingqiangZhou/bingqiangzhou.github.io#retypeset-zh my-blog
cd my-blog
git init -b main
```

**方式三：从 Releases 下载稳定版本压缩包**

前往 [GitHub Releases](https://github.com/BingqiangZhou/bingqiangzhou.github.io/releases) 下载最新版本的 **`Source code (zip)`** 解压使用，或按指定版本号浅克隆（如 `retypeset-zh-v1.0.0`）：

```bash
git clone -b retypeset-zh-v1.0.0 --single-branch --depth 1 https://github.com/BingqiangZhou/bingqiangzhou.github.io.git my-blog
```

也可以在 GitHub 切换到 `retypeset-zh` 分支，点击 **Code → Download ZIP** 获取最新开发快照。

### 2. 安装依赖并本地预览

```bash
pnpm install
pnpm dev
```

浏览器访问 `http://localhost:4321` 即可预览。

> 提示：Pagefind 搜索索引在构建阶段生成，本地测试站内搜索请先运行 `pnpm build && pnpm preview`。

## 个性化配置清单

部署前请按需修改以下 4 处文件：

| 文件 | 需要修改的内容 |
| --- | --- |
| `src/config.ts` | 站点标题、副标题、简介、作者名、部署域名 `site.url`、路径前缀 `site.base`、配色、页脚社交链接与建站年份 |
| `src/content/about/about.md` | 你的个人简介与联系方式 |
| `public/icons/` | 替换网站图标 `favicon.svg`（或改为 `.png`/`.ico` 并同步更新 `src/config.ts`）、默认分享图 `og-default.png` 与 OG Logo `og-logo.png` |
| `src/content/posts/` & `collections/` | 删除内置的两篇示例文章与示例合集，开始写入你的内容 |

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 类型检查并启动本地开发服务器 |
| `pnpm build` | 类型检查、生产构建并生成 LQIP 图片占位 |
| `pnpm preview` | 本地预览生产构建结果（含 Pagefind 搜索） |
| `pnpm new-post <文件名>` | 生成带标准 Frontmatter 的新文章 |
| `pnpm format-posts` | 一键修正全部 Markdown 文章的中英文标点与空格 |
| `pnpm lint` / `pnpm lint:fix` | 运行 ESLint 代码检查 / 自动修复 |

## 写作与合集

- **新建文章**：在 `src/content/posts/` 下创建 `.md` 文件（或运行 `pnpm new-post my-post`）。必填 Frontmatter 为 `title`、`published`（`YYYY-MM-DD`）、`description`（1~300 字符）；正文中不要写一级标题 `#`。
- **创建合集**：在 `src/content/collections/<slug>.md` 定义合集元数据（`title`、`description`、`status`、`sort`、`numbered` 等），并在对应文章 Frontmatter 中填写 `collection: <slug>` 和可选的 `collectionOrder`。
- **文章配图**：放入 `public/assets/images/` 目录（推荐 WebP 格式），构建时自动注入 LQIP 模糊占位。

更多示例请直接参考内置的 `src/content/posts/hello-world.md` 与 `writing-guide.md`。

## 部署指南

### GitHub Pages（推荐，已内置自动工作流）

本模板已内置 `.github/workflows/deploy.yml`：

1. 在 GitHub 创建一个新仓库（例如 `<你的用户名>.github.io` 或 `blog`）。
2. 修改 `src/config.ts` 中的部署地址：
   - **用户主页仓库**（`<username>.github.io`）：`url: 'https://<username>.github.io'`，`base: '/'`
   - **项目子路径仓库**（`<username>.github.io/<repo>`）：`url: 'https://<username>.github.io'`，`base: '/<repo>'`
3. 将代码推送到仓库的 `main` 分支：
   ```bash
   git add .
   git commit -m "init: my blog"
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
4. 在 GitHub 仓库进入 **Settings → Pages → Build and deployment**，将 **Source** 选择为 **GitHub Actions**，等待工作流完成即可上线。

### Vercel / Cloudflare Pages

将仓库导入 Vercel 或 Cloudflare Pages，使用以下构建配置即可：

- **Build command**：`pnpm build`
- **Output directory**：`dist`
- **Node.js version**：`22`

## 项目结构

```text
├── .github/workflows/deploy.yml  # GitHub Pages 自动构建部署
├── public/
│   ├── assets/images/            # 静态配图目录（建议 WebP）
│   ├── feeds/                    # RSS / Atom XSL 样式表
│   ├── fonts/                    # 字体资源
│   ├── icons/                    # Favicon 与 OG 卡片默认图/Logo
│   └── sounds/                   # 主题切换按键音效
├── scripts/
│   ├── new-post.ts               # 新建文章脚手架
│   ├── format-posts.ts           # CJK 排版空格格式化
│   └── apply-lqip.ts             # 构建期图片 LQIP 占位生成
├── src/
│   ├── content/
│   │   ├── posts/                # 博客文章（Markdown）
│   │   ├── collections/          # 合集配置与简介
│   │   └── about/                # 关于页内容
│   ├── components/               # 页面组件与交互小部件
│   ├── layouts/                  # 页面布局与 SEO / OG Head
│   ├── pages/                    # 路由、首页分片数据与 RSS/Atom/OG 端点
│   ├── plugins/                  # 自定义 Remark / Rehype 插件
│   ├── styles/                   # 全局样式与排版样式
│   ├── utils/                    # 内容查询、合集聚合与工具函数
│   ├── config.ts                 # 站点信息与主题配置
│   ├── content.config.ts         # 内容集合 Zod Schema
│   └── ui.ts                     # 中文界面文案
└── astro.config.ts               # Astro 7 与插件配置
```

## 致谢与协议

- 基于 [Astro](https://astro.build/) 构建
- 主题源自 [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset)
- 遵循 [MIT License](./LICENSE) 开源
