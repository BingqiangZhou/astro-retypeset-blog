# 更新日志

本文件记录 **retypeset-zh** 主题的所有重要版本变更，格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 与语义化版本规范（[SemVer](https://semver.org/lang/zh-CN/)）。

## [v2.3.0] - 2027-01-02

**第一性原理架构瘦身、知识网络闭环与 AI 时代原生分发版本**——清理零使用/历史遗留特性与双轨数据链路，为长文阅读与 Agent 时代补齐双向引用、相关阅读、`/llms.txt` 与原生 Markdown 端点。

### 新增

- **构建期知识图谱（0 KB 客户端 JS，`src/utils/knowledge-graph.ts`、`RelatedAndBacklinks.astro`）**：
  - **反向链接（「被以下文章引用」）**：静态解析站内 `/posts/<slug>/` 引用并自动反向汇聚，优先突出跨合集与独立文章引用（超过 6 条原生 `<details>` 折叠）；
  - **IDF 标签加权相关文章推荐（「延伸阅读」）**：综合发散标签逆文档频率权重、直接互链加权与体裁/时效微调，为每篇文章静态推荐 4 篇高相关延伸阅读（自动排除同合集上下篇重复项），彻底解决独立文章文末仅能跳无关日期相邻篇的问题。
- **Agent-Native 原生分发层（`src/pages/llms.txt.ts`、`src/pages/posts/[slug].md.ts`）**：
  - 按 `llmstxt.org` 规范生成全站知识地图 `/llms.txt`（含核心主题、合集总览与全部文章 `.md` 索引，并在关于页刊记中补入入口）；
  - 为每篇已发布文章静态生成纯净 Markdown 原文孪生端点 `/posts/<slug>.md`（附简洁 YAML 头信息与 `# 标题`）；
  - 文章页 `<head>` 注入 `<link rel="alternate" type="text/markdown">`，文末刊记区提供安静的一键「复制 Markdown」按钮（按需拉取并内存缓存）与「原文 .md ↗」入口。
- **万字长文深度阅读体验升级**：
  - **纯 CSS 宽表格横向滚动阴影提示**（`src/styles/markdown.css`）：零 JS 为 `.table-wrapper` 注入左右渐变墨影，移动端可滑表格一目了然；
  - **TOC 实时阅读进度与预计剩余时间**（`TOC.astro`）：复用现有滚动监听在目录底部实时显示 `X%` 与 `约剩 N 分钟` / `已读完`；
  - **图片放大图注**（`ImageZoom.astro`）：点击放大图片时在视口底部居中显示 `<figcaption>` 或 `alt` 图注；
  - **长文非侵入式断点续读**（`sticky-ui.ts`、`posts/[slug].astro`）：对 `≥ 8 分钟` 长文按 LRU（上限 30 篇）记录滚动进度，回访时在文首展示可一键跳转或忽略的续读胶囊，绝不劫持滚动条；
  - **快变技术旧文静默时效提示**：对发布/更新超过 365 天的 `工具评测` / `实践记录` 文章，在正文前展示克制的时效参考提示。
- **内容体检增强（`scripts/check-posts.ts`）**：新增 `description` 缺失/超长（> 300 字符）预检、正文一级标题 `#` 误用告警、核心主题 `/tags/` 链接校验，以及可选 `--orphans` 标志扫描 `public/assets/` 中无引用的孤立静态资源。

### 优化

- **首页无限滚动统一复用 `/search-index.json`**：移除 `src/pages/home-feed/[page].json.ts` 构建期分片预渲染管线，首页首屏继续 SSR 前 30 篇，后续批次直接从会话共享的 `/search-index.json` 增量渲染，减少静态构建产物与多次网络请求；`PostMeta.astro` 与动态时间线中的体裁（`category`）升级为可点击跳转 `/search/?category=...` 的筛选链接。
- **单 DOM 响应式搜索面板与长尾标签懒水合（`SearchRail.astro`、`search-controller.ts`）**：桌面右侧栏与移动筛选抽屉合并为单一响应式壳层（`.art-toc-shell`），首屏仅 SSR 核心主题与头部 12 个发散标签，长尾发散标签在展开、过滤或 URL 深链时从 `/search-index.json` 按需水合（`/search/index.html` 体积直降约 57%）；单选标签时顶部补齐编者导语与共现标签一键叠加筛选；抽取共享卡片构建器 `src/utils/post-card.ts` 供搜索页与标签页共用。
- **标签页收敛为核心主题 Hub（`/tags/[tag]/`）**：`/tags/[tag]/` 仅对 `CORE_TAGS` 构建高质量 SEO 主题落地页，发散标签统一经 `getTagHref()` 路由至 `/search/?tag=<tag>`，消除大量低篇数薄标签页与 `astro.config.ts` 中手工扫描 frontmatter 的 `thinTagSet` 逻辑。
- **正文与 Mermaid 脚本按页门控（`Layout.astro`、`rehype-katex-cjk-warning.mjs`）**：构建期同时探测 `hasMath` 与 `hasMermaid`，仅在含正文页面挂载 `ImageZoom` / `CodeCopyButton`，仅在真正包含 Mermaid 图表的页面挂载 `MediaEmbed`（零无效内联脚本进入首页、搜索、标签与 404 页）。
- **关于页与合集索引页精简**：关于页移除过度复杂的吸顶推入顶栏与右侧轨滚动监听（回归静谧静态排版并保持与左侧栏顶距齐平）；合集索引页移除仅桌面端可见的「专题连载 / 持续栏目」冗余第二维筛选，统一双端体验。

### 移除与升级指引

- **移除主题切换按键音效**：删除 `src/components/Widgets/SoundEffect.astro` 与 `public/sounds/tap_01..05.wav`（消除全站每个 HTML 页面内联的 Web Audio 脚本）。
- **移除未使用的 `:::gallery` 横向画廊语法**：清理 `remark-container-directives.mjs`、`rehype-image-processor.mjs`、`MediaEmbed.astro` 与 `extension.css` 中的相关逻辑。
- **移除冗余组件与数据端点**：删除 `src/pages/home-feed/[page].json.ts`、`src/components/Widgets/AboutBar.astro` 与 `src/components/Widgets/AboutRail.astro`。
- **精简配置与类型（升级请同步清理）**：
  - `src/config.ts` 移除 `global.dateFormat`（纯中文单语站全站统一 `YYYY-MM-DD`）与失效开关 `global.katex`（KaTeX 已由构建期 `hasMath` 自动按页加载）；
  - `src/taxonomy.ts` 移除不再需要的 `MIN_INDEXED_TAG_POSTS`；
  - `src/types/global.d.ts` 移除未使用的 `@unocss/preset-attributify` 与 `webkitAudioContext` 声明。

## [v2.2.0] - 2027-01-02

### 新增

- **智能混合 WebP 图片优化脚本（`scripts/optimize-images.ts` / `pnpm optimize-images`）**：自动对比静态 PNG/JPG/JPEG 与超大无损静态 WebP 的无损/有损（`quality: 85, smartSubsample: true`）编码结果，在保护 UI 截图与图表清晰度的同时避免摄影图/AI 插画转无损 WebP 体积反膨胀，并自动更新 Markdown 中的图片路径引用（跳过多帧动图 WebP）。
- **OG 卡片 PNG8 量化与哈希增量缓存（`src/pages/og/[...image].ts`）**：使用 `sharp` 将 `astro-og-canvas` 输出的 32-bit PNG 压缩为 8-bit 调色板 PNG（体积降低约 75%），并按文章标题、摘要与 Logo 指纹缓存至 `.astro/og-cache/`，自动复用 CI 的 `.astro` 缓存，二次构建路由生成提速约 9 倍。
- **结构化数据扩展与薄标签 SEO 治理（`Head.astro`、`astro.config.ts`、`src/taxonomy.ts`）**：
  - 为文章页 `BlogPosting` 补充 `wordCount`、`timeRequired`、`publisher` 以及 `og:image:width/height/type/alt`；
  - 新增文章页、合集页、标签页与关于页的 `BreadcrumbList`、`CollectionPage` 及 `ProfilePage` JSON-LD；
  - 在 `src/taxonomy.ts` 新增 `MIN_INDEXED_TAG_POSTS`（默认 `3`），对不足该篇数的非核心发散标签页自动输出 `<meta name="robots" content="noindex, follow">`，并在 Sitemap 中过滤 `/search/` 与薄标签页。
- **CI 内容规范门禁（`.github/workflows/deploy.yml`）**：构建工作流新增 `pnpm check:posts --strict` 校验步骤，合入前自动拦截失效内链、缺失本地资源、分类标签违规与 CJK 加粗断层。

### 优化

- **单一共享静态索引（移除 `/timeline-index.json`）**：在 `/search-index.json` 的字典压缩元组中追加 `minutes` 与 `pinned` 字段，并提供会话级内存共享加载器 `loadSharedSearchIndex`，首页写作日历、搜索页与标签页共用同一份静态索引，跨页切换零重复拉取（总索引体积减少约 50%）。
- **消除长合集与高频标签页的 $O(N^2)$ HTML 膨胀**：
  - `CollectionNav.astro` 移除文末重复的全量章节列表，改为联动右侧/抽屉 TOC 面板的「展开合集目录」按钮与合集主页入口；
  - `TOC.astro` 对超过 30 篇的长连载合集实行居中 30 篇窗口化渲染（前后附完整合集入口），彻底将单篇 HTML 开销封顶为 $O(1)$；
  - `/tags/[tag]/` 改为首屏 SSR 前 30 篇（`TAG_PAGE_SIZE`）+ 复用 `/search-index.json` 滚动渐进加载，右侧标签栏仅 SSR 核心主题与头部发散标签，长尾标签展开或输入过滤时按需水合，大幅压缩标签页构建体积。
- **`serif` 模式构建期字体 CSS 自动剪枝（`astro.config.ts`）**：生产构建时自动扫描全站源码与内容实际使用的非 ASCII 码点，剔除全站零命中的 `EarlySummer` `@font-face` 分片声明（如未使用的假名与生僻字块），同时保持开发热更新与模板通用性。
- **RSS / Atom 订阅体验全面中文化**：重绘 `public/feeds/rss-style.xsl` 与 `public/feeds/atom-style.xsl` 为中文出版物风格并支持系统深色模式；`src/utils/feed.ts` 规范 `language: 'zh-CN'`、附带 OG 封面图，并将 Mermaid 源码块替换为「前往原文查看交互流程图」提示。
- **无障碍（a11y）与阅读交互细节**：
  - `Layout.astro` 新增键盘可见的「跳至正文」Skip Link 与 `#main-content`；
  - `Navbar.astro` 为激活栏目补齐 `aria-current="page"`；`Header.astro` 副标题改为 `<p>`，规范首页、搜索页与 404 页标题大纲层级（无跳级 `h1 → h2`）；
  - `global.css` 新增克制的全局 `:focus-visible` 焦点环；
  - `ImageZoom.astro` 增强 Mermaid 流程图放大查看器，支持关闭按钮与点击切换「适配视口 / 100% 原始尺寸可滚动」视图；
  - `rehype-image-processor.mjs` 在跳过 `![_说明]` 图注的同时自动剥离 `<img alt>` 的前导下划线，保留干净无障碍文本。
- **客户端脚本模块化与依赖精简**：抽离 `src/scripts/search-controller.ts`、`src/scripts/tag-page.ts` 与 `src/utils/clipboard.ts`（含非 HTTPS 预览环境复制兜底）；移除未使用的 `reading-time` 依赖并完善 `tsconfig.json` 排除目录。

### 修复

- **HTML / JSON-LD 安全转义**：`Head.astro` 序列化 JSON-LD 时转义 `<` 为 `\u003c`，防止标题或摘要含 `</script>` 破坏 DOM；`remark-container-directives.mjs` 对自定义提示框与折叠块标题执行 HTML 实体转义。

## [v2.1.0] - 2026-12-31

### 破坏性变更与升级指引

- **两层正交分类体系与 Schema 升级（`src/taxonomy.ts`、`src/content.config.ts`）**：新增统一分类法定义文件 `src/taxonomy.ts`；文章 Frontmatter 新增必填字段 `category`（受控单选体裁，默认 6 项：`学习笔记`、`见闻纪要`、`工具评测`、`实践记录`、`日志随笔`、`优质转载`），并将 `tags` 由可选升级为必填非空数组（支持开放式发散标签与推荐核心主题锚点）。从 `v2.0.x` 升级的老用户需为已有文章补齐 `category` 与至少 1 个 `tags`，并可按需在 `src/taxonomy.ts` 中自定义体裁与核心主题列表。

### 新增

- **体裁 × 开放标签两层分类架构（`src/taxonomy.ts`）**：将「内容体裁（`category`）」与「主题标签（`tags`）」正交解耦——`category` 保持严格单选以确保全站列表元信息与检索体裁清晰一致，`tags` 支持自由发散具体技术、工具与概念，同时通过 `CORE_TAGS` 将高频核心主题锚定在侧栏前列并附带编者简介。
- **搜索页三维分面与分区标签筛选**：`/search/` 与 `/search-index.json` 升级为「年份 × 体裁 × 多标签交集」三维实时动态分面计数；桌面端右栏与窄屏筛选抽屉均分区展示「核心主题」与可折叠「发散标签」，并新增实时标签搜索过滤框与 `?category=` URL 参数支持。
- **标签页体裁快筛与相关标签导航**：`/tags/[tag]/` 新增页内体裁胶囊快筛、共现相关标签推荐、核心主题描述展示，以及支持实时筛选与长尾折叠的分区标签右栏。
- **分类防腐检查与脚手架增强**：`pnpm check:posts` 新增分类法合规校验（体裁词误入标签报错、URL 保留字符拦截、大小写冲突与常用术语拼写提示，移除旧版孤立标签告警）；`pnpm new-post` 新增 `--category` 与逗号分隔多 `--tag` 参数及即时合法性校验。

### 优化

- **全站元数据、SEO 与订阅源统一接入 `category`**：首页时间线、文章卡片（`PostItem` / `PostMeta`）、首页日历筛选结果、文章页头体裁直达链接（`/search/?category=...`）、Pagefind `category` 过滤器、JSON-LD `articleSection` 以及 RSS / Atom 分类字段全部从「首标签占位」切换为正式的 `category` 字段。

### 文档

- 同步更新模板仓库 `README.md`、`AGENTS.md` 与示例文章（`hello-world.md`、`writing-guide.md`），提供精简通用的 `src/taxonomy.ts` 开箱预设并补充新分类体系与脚手架使用说明。

## [v2.0.4] - 2026-12-30

### 优化

- **统一页面转场与消除加载重排**：将整站页面切换收敛为统一的 `160ms` `root` View Transition（`src/styles/transition.css`），移除基于元素位图变形的 `ListTransition.astro` 与分散的 `transition:name` 声明，避免多行中文标题拉伸变形并消除首屏重排抖动；在 `Layout.astro` 中补充轻量 `pointerdown` 预加载监听器以缩短点击/触控切换延迟，并为首页分片无限滚动增加内存缓存以加速后退恢复。
- **搜索页首屏 SSR 与静态元数据分面解耦**：`/search/` 首屏直接服务端渲染最新 12 篇文章（`SEARCH_PAGE_SIZE`），并新增轻量字典压缩静态索引端点 `/search-index.json`（`src/utils/search-index.ts`），令默认浏览、无限滚动与多标签交集/年份动态计数筛选瞬间完成，仅在用户输入关键词时按需加载 Pagefind WASM 引擎。
- **全站非文章页留白与视觉进一步净化**：移除首页、合集索引/详情、搜索、标签、关于页、404 页面与各右侧导航栏中的冗余分割线，并移除合集详情页顶部阅读进度条，与文章阅读页保持一致的极简水墨纸面观感。

### 移除

- **移除构建期 LQIP 模糊占位后处理**：删除 `scripts/apply-lqip.ts`、`src/assets/lqip-map.json`、`src/styles/lqip.css` 及 `pnpm apply-lqip` 脚本，精简构建管线（`pnpm build` 直接为 `astro check && astro build`）；图片布局稳定性继续由 `rehype-image-processor.mjs` 在构建期自动注入固有 `width`/`height` 与懒加载属性保障。
- **移除 `src/components/Widgets/ListTransition.astro`**：由统一 `root` View Transition 替代。

### 文档

- 同步更新主题 `README.md`、`AGENTS.md` 以及内置示例内容（`src/content/about/about.md`、`hello-world.md`、`writing-guide.md`），移除过期的 LQIP 与 `ListTransition` 说明并补充静态搜索索引与统一转场架构说明。

## [v2.0.3] - 2026-12-29

### 优化

- **文章页头部简化与合集目录原位切换**：移除文章顶栏（`ArticleBar`）与浮动返回按钮（`BackButton`），文章页移动端恢复显示主导航栏（带轻柔底边线）；文首元信息行右侧的合集胶囊按钮支持原位切换桌面 `xl+` 右栏「合集目录 / 文章目录」（附微光提示动效）与窄屏目录抽屉，目录交互与滚动高亮统一收敛至 `TOC.astro`，文末刊记新增「全部文章 →」入口。
- **右下角浮动操作区精简**：窄屏文章目录浮钮（`< xl`）改为常驻可见，仅回顶进度按钮按滚动阈值渐显，同时释放桌面端右栏底部可用空间。
- **文章页视觉留白净化**：移除文章元信息行、文末刊记、时间线上下篇导航与桌面目录头部的分割线，强化极简纸面阅读质感。
- **页脚主题署名更新**：将页脚 `Powered by` 链接统一更新为 `astro-retypeset-blog`。

### 移除

- 移除冗余组件 `src/components/Widgets/ArticleBar.astro` 与 `src/components/Widgets/BackButton.astro`，以及 `src/utils/sticky-ui.ts` / `HomeInfiniteList.astro` 中不再使用的来源列表返回状态逻辑。

## [v2.0.2] - 2026-12-29

### 优化

- **文章页顶栏静态化与右下角浮动操作组**：将文章页 `ArticleBar` 调整为随内容自然滚动的静态顶栏（并收紧标题与合集导航的 `scroll-margin-top`），同时在右下角 `BackToTopFloat` 聚合返回列表、窄屏目录与返回顶部操作，并在 `sticky-ui.ts` 中记录来源列表状态（返回首页 / 合集 / 标签 / 搜索）。
- **全视口完整展示文章与合集摘要**：首页文章列表、动态分片列表、合集索引页及合集详情页在移动端与桌面端均完整展示摘要文本，移除窄屏隐藏与 `line-clamp-2` 截断，并统一列表标题字重。
- **收紧移动端与平板顶栏及导航间距**：优化 `< lg` 视口下的页面顶部留白、`Header` / `Navbar` 垂直间距与主题按钮位置，减少首屏无效空白。

### 维护

- **升级 GitHub Pages 部署工作流至 Node 24 兼容版本**：更新 `.github/workflows/deploy.yml` 中的 `checkout@v7`、`pnpm/action-setup@v6`、`setup-node@v7`、`cache@v6`、`upload-pages-artifact@v5`（显式开启 `include-hidden-files: true` 保留 `.nojekyll`）与 `deploy-pages@v5`。

## [v2.0.1] - 2026-12-27

### 修复

- **移动端目录抽屉宽度塌陷**：将 `.side-rail-panel` 的宽度计算限定在 `@media (min-width: 1280px)` 内，修复窄屏（`< 1280px`）下打开文章底部目录抽屉（`<aside id="article-toc">`）时被压扁为 `0px` 的布局问题。
- **弹窗鼠标点击聚焦黑框**：`focusDialogPanel` 改为聚焦模态弹窗容器本身（`tabIndex = -1` 并设置 `[role="dialog"]:focus { outline: none }`），消除鼠标点击打开日历、文章目录或搜索筛选抽屉时首个按钮出现浏览器默认聚焦框的问题，同时保留完整的键盘 Tab 顺序与关闭焦点归还。

### 文档

- **刷新全部 v2.0 主题预览图**：基于 v2.0 模板产物重新拍摄并替换 `docs/images/` 下全部 9 张桌面与移动端预览图（2x 视网膜无损 WebP），并新增首页写作日历（`home-calendar.webp`）与出版物刊记关于页（`about.webp`），在 `README.md` 完整展示 11 张预览图。

## [v2.0.0] - 2026-12-27

**retypeset-zh 2.0 重大设计重构版本**——以「**单色暖调水墨 · 出版物编排 · 三栏齐平**」为统一视觉语言，对首页、文章阅读页、合集索引与详情页、全文搜索页、标签页、关于页及全局交互进行全站级重设计，并在工程层实现单容器响应式目录与 `O(log N)` 滚动追踪。

### v1.x → v2.0.0 新旧版本对比

| 维度 | v1.x（v1.0 – v1.3.1） | v2.0.0（全新架构） |
| :--- | :--- | :--- |
| **视觉与色彩体系** | 亮黄荧光高亮 + 默认无衬线；各页顶部排版间距与对齐方式各自独立 | 单色暖调水墨高亮（oklch）+ 默认衬线排印（`EarlySummer` + `STIX`）；全站 7 类页面统一 **吸顶栏 + 桌面端 `xl+`（1280px）右侧栏** 齐平基线 |
| **首页文章流** | 按年分段普通文章列表 + 静态分片无限滚动 | **竖向墨水脊线时间线**（年 → 月 → 日）+ 吸顶动态滚动日期栏 + 懒加载日历弹窗（月历 / 12 月快选 / 365 天年度热力图 / 随机一天）+ `?date=` / `?month=` 精确筛选 |
| **文章阅读页** | 仅 `2xl`（1536px）展示右侧纯目录，窄屏使用独立右下角目录浮钮；合集仅在文首横幅与文末展示 | 吸顶阅读栏（顶部为分类/合集徽标，滚动后方向切入当前章节 + 1.5px 墨线阅读进度）+ **`xl+` 起即展开双标签右栏（文章目录 / 合集目录）**，窄屏复用于单容器抽屉 + 文末同日时间线反链与时间线上下篇 |
| **合集索引与详情** | 基础合集列表 + 单一章节清单 | 索引页按「持续更新 / 已完结」脊线分组 + **顶栏状态 × 右栏体裁正交组合筛选** + 排序切换；详情页支持**本地已读圆点与继续阅读**、可折叠编者长说明、8 篇以上自动启用标题筛选、正倒序切换与右栏实时同步 |
| **搜索与标签页** | 常规搜索框 + 顶部横向标签芯片（单标签切换） | 吸顶无边框搜索栏 + **多标签交集 × 年份动态分面计数**（桌面右栏 / 窄屏横条与筛选抽屉）+ 返回导航分页与滚动位置自动恢复；搜索严格聚焦文章（排除关于页）；标签页升级为墨水脊线布局与移动端当前标签自动居中横条 |
| **关于页** | 纯静态 Markdown 正文 | 出版物「编者引言 / 格言 + 4 栏写作统计账本 + 正文 + 年度写作分布与刊记」布局，内置右侧刊记索引与邮箱一键复制按钮 |
| **返回顶部交互** | 右侧栏内嵌文字按钮与窄屏圆形浮钮并存，不同页面显隐与进度环不统一 | 全站统一为右下角**带阅读进度环的浮动按钮**（`BackToTopFloat`），桌面端右边缘与全部右栏齐平，无冗余重复入口 |
| **HTML 体积与滚动性能** | 目录与合集列表在桌面/窄屏分别渲染；列表滚动逐项线性遍历 | 单容器响应式 TOC 消除双份 DOM（实测长合集单篇 HTML 体积直降 **10–30 KB**）；抽离共享工具 `sticky-ui.ts`，全站滚动定位升级为 `O(log N)` 二分查找与弹窗无障碍焦点管理 |

### 破坏性变更与升级指引

- **默认主题视觉调整（`src/config.ts`）**：`color.light.highlight` 与 `color.dark.highlight` 更新为单色暖调水墨色，`global.fontStyle` 默认改为 `'serif'`（老用户升级后可按需保留原有自定义配色或改回 `'sans'`）。
- **关于页 Schema 扩展（`src/content.config.ts`）**：`about` 集合新增可选 Frontmatter 字段 `lead`（卷首导语）与 `motto`（斜体格言），兼容无 Frontmatter 的旧版 `about.md`。
- **组件接口与移除项**：移除已被替代的 `TagList.astro`、`BackToTopButton.astro`、`top-icon.svg`、`heading-anchor.svg`；精简 `CollectionNav.astro`（移除 `variant` 属性）与 `BackButton.astro`（移除 `iconOnly` 属性）。
- **搜索索引边界变更**：`/about/` 页面不再写入 `data-pagefind-body`，站内搜索严格仅检索文章内容。

### 新增

- **首页时间线与写作日历**：新增 `TimelineBar`、`TimelineSection`、`TimelineCalendar`、`timeline-calendar.ts` 与静态索引端点 `/timeline-index.json`，支持滚动推入式当前日期栏、月历、年份 12 月选择器、365 天年度热力图、随机一天、按日/按月 URL 筛选及后退状态恢复。
- **全站吸顶主栏与 `xl+` 右侧栏体系**：为文章、合集索引、合集详情、搜索、标签与关于页统一打造 `ArticleBar`、`CollectionsIndexBar` / `CollectionsIndexRail`、`CollectionBar` / `CollectionRail`、`SearchBar` / `SearchRail`、`AboutBar` / `AboutRail`；所有桌面右栏从 `xl`（1280px）即生效。
- **合集阅读追踪与卷内定位**：新增基于 `localStorage`（`read-posts-v1`）的章节已读圆点切换与「继续阅读」快捷入口；无编号持续栏目自动按月分组归档；8 篇及以上合集自动显示标题关键词实时筛选，并与右栏同步过滤及正倒序。
- **多维动态分面搜索**：文章构建期写入 `type` / `year` / `tag` 过滤器与 `description` / `tags` / `collection` 元数据，搜索页支持关键词、多标签交集、年份与排序实时组合，并在返回导航时自动恢复已加载条数与滚动位置。
- **出版物风格关于页**：新增全站文章/字数/合集/写作日统计账本、年度文章柱状分布、始建首篇与最近更新刊记，以及正文/右栏邮箱一键复制功能。
- **共享客户端 UI 工具（`src/utils/sticky-ui.ts`）**：集中封装方向滚动槽（`rollSlotItem`）、二分滚动定位（`findLastPassedIndex`）、右栏可视区跟随、已读记录持久化与弹窗焦点管理。

### 优化

- **单容器响应式文章目录**：将文章页桌面右栏目录与窄屏目录弹层统一为单一响应式 `<aside id="article-toc">`，DOM 节点减半、显著瘦身文章 HTML，同时为移动端「合集目录」补齐合集主页跳转链接。
- **全站统一返回顶部浮钮**：移除 6 个右侧栏内嵌的回顶链接与独立 `BackToTopButton`，全站统一复用带 SVG 环形进度的 `BackToTopFloat`（桌面端 `xl:right-[2rem]` 与右栏对齐）。
- **排版细节与中文字体度量**：全局引入 `.ui-cjk-control` 令 serif 模式下的中文胶囊控件优先采用 `EarlySummer` 度量以消除垂直偏移；统一 7 个吸顶栏移动端高度与 `is-stuck` 边框阈值；正文与关于页优化行高、段距与 H2 墨点装饰。
- **无障碍与键盘体验**：补全 3 个模态抽屉（日历、文章目录、搜索筛选）的打开聚焦与关闭焦点归还；首页分片加载失败提示升级为可聚焦 `<button>`；消除 `CollectionBar` 相邻重复链接 Tab 焦点；移动端标签横条自动将当前标签居中滚入视口；`reduce-motion` 覆盖全部新增动效与过渡。
- **404 页面文案清理**：移除残留的旧版说明文字，保持纯中文极简引导。

### 修复

- **代码块复制按钮层级穿透**：将 `.code-copy-button` 从 `z-99` 修正为 `z-10`，避免滚动或触屏常驻时覆盖吸顶栏、返回顶部浮钮与目录抽屉。
- **标签页双 `<h1>` 违规**：`Header.astro` 将 `isTag` 纳入 `hasOwnHeading`，确保全站每一类页面严格仅有一个 `<h1>`。
- **合集索引右栏顺序错乱与筛选割裂**：右栏默认顺序与主栏「持续更新 → 已完结」分组严格对齐；顶栏状态与右栏体裁改为正交组合筛选并补充空态重置。
- **合集详情右栏不同步**：修复关键词筛选与正倒序切换时右栏未隐藏/未同步倒序的问题，移除无意硬编码的 `font-sans sm:font-serif`。
- **首页筛选重复 ID 与热力图滚动偏移**：筛选结果行不再重复生成与隐藏主时间线冲突的 `id="post-<slug>"`；为 `.tl-hm-scroll` 补充 `position: relative`；修复非根 `base` 路径下首页与 `BackButton` 的路径识别。
- **文章吸顶栏误抓隐藏脚注标题**：`ArticleBar` 排除 `.sr-only` 与 `section[data-footnotes]`，避免文末滚出英文 `Footnotes`，同时补齐文末短小节高亮。
- **高屏关于页首屏误高亮**：限制 `atBottom` 仅在真实滚动（`y > 40`）后生效，防止高分辨率显示器打开关于页时首屏高亮最后一项。

### 移除

- 移除零引用旧组件 `src/components/TagList.astro`、`src/components/Widgets/BackToTopButton.astro` 与旧图标 `src/assets/icons/top-icon.svg`、`src/assets/icons/heading-anchor.svg`。

### 快速获取本版本

- 在模板仓库主页点击 **Use this template → Create a new repository** 一键建库；或
- 直接下载本 Release 底部的 **`Source code (zip)`** 解压使用；或
- 使用 Git 拉取本稳定版本：
  ```bash
  git clone -b v2.0.0 --depth 1 https://github.com/BingqiangZhou/astro-retypeset-blog.git my-blog
  ```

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
