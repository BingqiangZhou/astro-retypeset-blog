# astro-retypeset-blog (`retypeset-zh`)

[![Release](https://img.shields.io/github/v/release/BingqiangZhou/astro-retypeset-blog?label=release)](https://github.com/BingqiangZhou/astro-retypeset-blog/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

一个基于 [Astro 7](https://astro.build/) 的极简中文个人博客模板（主题名 `retypeset-zh`），深度定制自 [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset)。

本仓库为**纯净模板仓库**，不含任何个人文章与历史图片，内置 2 篇示例文章、1 个示例合集与开箱即用的 GitHub Pages 自动部署工作流，可直接一键创建并部署为你的个人博客。

> 在线效果预览：<https://bingqiangzhou.github.io/> · [版本发布（Releases）](https://github.com/BingqiangZhou/astro-retypeset-blog/releases) · [更新日志（CHANGELOG）](./CHANGELOG.md)

## 效果预览

以下截图均直接截取自本模板内置的示例站点（点击图片可查看大图）：

### 桌面端

| 首页时间线（亮色模式） | 首页时间线（暗色模式） |
| :---: | :---: |
| ![首页时间线亮色模式](./docs/images/home-light.webp) | ![首页时间线暗色模式](./docs/images/home-dark.webp) |

| 首页写作日历与热力图 | 出版物刊记关于页与写作账本 |
| :---: | :---: |
| ![首页写作日历](./docs/images/home-calendar.webp) | ![关于页与写作刊记](./docs/images/about.webp) |

| 文章排版与双标签右侧目录（亮色） | 数学公式、Mermaid 图表与阅读进度（暗色） |
| :---: | :---: |
| ![文章阅读页亮色模式](./docs/images/post-light.webp) | ![文章扩展语法暗色模式](./docs/images/post-dark.webp) |

| 专题合集、已读追踪与卷内定位 | Pagefind 多维分面检索与标签索引 |
| :---: | :---: |
| ![专题合集页](./docs/images/collections.webp) | ![站内全文搜索页](./docs/images/search.webp) |

### 移动端

| 移动首页时间线（亮色） | 移动文章阅读页（暗色） | 窄屏双标签目录抽屉 |
| :---: | :---: | :---: |
| <img src="./docs/images/mobile-home.webp" alt="移动端首页时间线" width="240" /> | <img src="./docs/images/mobile-post-dark.webp" alt="移动端文章阅读页" width="240" /> | <img src="./docs/images/mobile-toc-drawer.webp" alt="移动端双标签目录抽屉" width="240" /> |

## 特性

- **水墨出版物极简排版（v2.0 全新重构）**：纯中文排印，内置亮色 / 暗色双色主题（oklch 单色暖调水墨体系）、`EarlySummer` + `STIX` 衬线/无衬线切换，以及桌面 `xl+`（1280px）三栏齐平布局（列表与索引页配备吸顶主栏与右侧导航栏，全站去冗余分割线，阅读与浏览界面干净通透），移动端与桌面端均完整展示文章及合集摘要
- **首页竖向时间线与写作日历**：按年/月/日组织墨水脊线时间线，配备滚动推入式当前日期吸顶栏、懒加载月历 / 12 月选择器 / 365 天年度写作热力图、随机一天与 `?date=` / `?month=` 精确筛选
- **沉浸阅读与万字长文体验**：极简文章页头（元信息 + 标签 + 合集目录原位切换）+ 右下角浮动操作区（窄屏常驻目录 / 阅读进度环回顶）+ 桌面 `xl+` 双标签右侧栏（文章目录 / 合集目录，底部实时显示阅读进度与预计剩余时间），支持万字长文非侵入式断点续读、宽表格纯 CSS 横向滚动阴影、图片放大图注与旧技术评测静默时效提示
- **构建期知识网络与体系化合集**：构建期零 JS 自动计算双向链接（「被以下文章引用」）与 IDF 加权相关文章推荐（「延伸阅读」）；合集支持状态筛选与排序、本地已读标记、继续阅读、可折叠编者长说明、标题实时筛选、正倒序切换与同步右侧定位栏
- **体裁 × 开放标签两层分类体系**：在 `src/taxonomy.ts` 中统一维护受控单选「内容体裁（`category`）」与推荐「核心主题（`CORE_TAGS`）」，文章可自由组合任意发散标签；核心主题自动生成 `/tags/[tag]/` SEO 主题落地页（首屏 SSR 30 篇 + 页内体裁快筛 + 相关标签），发散标签直达 `/search/?tag=<tag>` 多维检索
- **单一共享索引 + Pagefind 三维分面全文检索**：首页滚加载、写作日历、搜索页与标签页共用一份紧凑静态索引（`/search-index.json`）；搜索侧栏与移动抽屉合并为单一响应式面板，首屏仅 SSR 核心主题与头部发散标签、长尾按需懒水合，输入关键词时按需加载 Pagefind WASM 全文检索；支持相关性/最新排序、全站 `/` / `Cmd+K` 快捷键与后退状态恢复
- **静谧出版物关于页**：支持 `lead` / `motto` 卷首引言、自动统计 4 栏写作账本、年度文章分布、建站刊记（含 RSS / Atom / `llms.txt` 入口）与邮箱一键复制
- **AI 原生分发与轻量高性能**：内置 `/llms.txt` 知识地图、每篇文章纯净 `/posts/<slug>.md` 原文端点与一键「复制 Markdown」；统一 `160ms` `root` View Transition 与 `pointerdown` 预加载、按页按需挂载正文/公式/Mermaid 脚本、字体 CSS 构建期按需剪枝、PNG8 量化缓存 OG 卡片、智能混合 WebP 优化脚本（`pnpm optimize-images`）以及 CI 内容体检门禁（`pnpm check:posts --strict`）

## 快速开始

环境要求：**Node.js 22+**、[pnpm](https://pnpm.io/) 10。

### 1. 获取主题模板

**方式一：点击 GitHub「Use this template」一键建库（最推荐）**

1. 点击本仓库右上角的绿色按钮 **Use this template → Create a new repository**；
2. 将新仓库命名为 `<你的用户名>.github.io`（或其他任意名称），创建后即可克隆到本地开始编辑：
   ```bash
   git clone https://github.com/<你的用户名>/<你的仓库名>.git
   cd <你的仓库名>
   ```

**方式二：直接克隆或使用 degit 拉取**

```bash
# 直接浅克隆
git clone --depth 1 https://github.com/BingqiangZhou/astro-retypeset-blog.git my-blog
cd my-blog

# 或使用 degit（不含 .git 目录）
npx degit BingqiangZhou/astro-retypeset-blog my-blog
```

**方式三：从 Releases 下载稳定版本压缩包**

前往 [GitHub Releases](https://github.com/BingqiangZhou/astro-retypeset-blog/releases) 下载最新版本的 **`Source code (zip)`** 解压使用，或按指定版本号浅克隆（如 `v2.3.0`）：

```bash
git clone -b v2.3.0 --depth 1 https://github.com/BingqiangZhou/astro-retypeset-blog.git my-blog
```

### 2. 安装依赖并本地预览

```bash
pnpm install
pnpm dev
```

浏览器访问 `http://localhost:4321` 即可预览。

> 提示：Pagefind 搜索索引在构建阶段生成，本地测试站内搜索请先运行 `pnpm build && pnpm preview`。

## 个性化配置清单

部署前请按需修改以下 5 处文件：

| 文件 | 需要修改的内容 |
| --- | --- |
| `src/config.ts` | 站点标题、副标题、简介、作者名、部署域名 `site.url`、路径前缀 `site.base`、配色、页脚社交链接与建站年份 |
| `src/taxonomy.ts` | 内容体裁列表（`POST_CATEGORIES`）、推荐核心主题锚点（`CORE_TAGS` 及其简介）与常用术语拼写提示 |
| `src/content/about/about.md` | 你的个人简介、联系方式以及可选的 `lead`（卷首导语）/ `motto`（格言）Frontmatter |
| `public/icons/` | 替换网站图标 `favicon.svg`（或改为 `.png`/`.ico` 并同步更新 `src/config.ts`）、默认分享图 `og-default.png` 与 OG Logo `og-logo.png` |
| `src/content/posts/` & `collections/` | 删除内置的两篇示例文章与示例合集，开始写入你的内容 |

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 类型检查并启动本地开发服务器 |
| `pnpm build` | 类型检查与生产构建（含 Pagefind 搜索索引与静态分片） |
| `pnpm preview` | 本地预览生产构建结果（含 Pagefind 搜索） |
| `pnpm new-post <文件名>` | 生成带标准 Frontmatter 的新文章（支持 `--category` / `--tag` / `--collection`） |
| `pnpm format-posts` | 一键修正全部 Markdown 文章的中英文标点与空格 |
| `pnpm optimize-images` | 智能混合 WebP 优化 `public/assets/images/` 静态配图并自动更新引用 |
| `pnpm check:posts` | 体检体裁/标签合规、摘要/H1、站内断链、图片完整/格式与 CJK 加粗陷阱（支持 `--strict` / `--orphans`） |
| `pnpm lint` / `pnpm lint:fix` | 运行 ESLint 代码检查 / 自动修复 |

## 写作与合集

- **新建文章**：在 `src/content/posts/` 下创建 `.md` 文件（或运行 `pnpm new-post my-post --category 实践记录 --tag 效率工具,Astro`）。必填 Frontmatter 为 `title`、`published`（`YYYY-MM-DD`）、`description`（1~300 字符）、`category`（受控体裁，定义于 `src/taxonomy.ts`）与 `tags`（至少 1 个主题标签，支持核心主题 + 自由发散标签）；正文中不要写一级标题 `#`。
- **创建合集**：在 `src/content/collections/<slug>.md` 定义合集元数据（`title`、`description`、`status`、`sort`、`numbered` 等），并在对应文章 Frontmatter 中填写 `collection: <slug>` 和可选的 `collectionOrder`。
- **文章配图**：放入 `public/assets/images/` 目录（推荐 WebP 格式），构建时自动注入图片固有宽高与懒加载属性，避免布局偏移。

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
├── docs/images/                  # README 主题预览截图（不参与站点构建，可按需删除）
├── public/
│   ├── assets/images/            # 静态配图目录（建议 WebP）
│   ├── feeds/                    # RSS / Atom XSL 样式表
│   ├── fonts/                    # 字体资源
│   └── icons/                    # Favicon 与 OG 卡片默认图/Logo
├── scripts/
│   ├── new-post.ts               # 新建文章脚手架
│   ├── format-posts.ts           # CJK 排版空格格式化
│   ├── optimize-images.ts        # 智能混合 WebP 配图优化
│   └── check-posts.ts            # 文章断链与内容体检
├── src/
│   ├── content/
│   │   ├── posts/                # 博客文章（Markdown）
│   │   ├── collections/          # 合集配置与简介
│   │   └── about/                # 关于页内容
│   ├── components/               # 页面组件与交互小部件（含反向链接与延伸阅读）
│   ├── layouts/                  # 页面布局（按页门控正文/Mermaid 脚本）与 SEO / OG Head
│   ├── pages/                    # 路由、共享静态索引、/llms.txt、/posts/[slug].md 与 RSS/Atom/OG 端点
│   ├── plugins/                  # 自定义 Remark / Rehype 插件
│   ├── scripts/                  # 搜索与标签页客户端控制器模块
│   ├── styles/                   # 全局样式与排版样式
│   ├── utils/                    # 内容查询、合集聚合、构建期知识图谱与共享卡片工具
│   ├── config.ts                 # 站点信息与主题配置
│   ├── taxonomy.ts               # 内容体裁、核心主题与标签校验配置
│   ├── content.config.ts         # 内容集合 Zod Schema
│   └── ui.ts                     # 中文界面文案
└── astro.config.ts               # Astro 7 与插件配置
```

## 致谢与协议

- 基于 [Astro](https://astro.build/) 构建
- 主题源自 [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset)
- 遵循 [MIT License](./LICENSE) 开源
