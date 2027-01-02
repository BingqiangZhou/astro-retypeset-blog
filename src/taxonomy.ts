export interface CategoryMeta {
  readonly name: PostCategory
  readonly description: string
}

export interface TagMeta {
  readonly name: CoreTag
  readonly group: TagGroup
  readonly description: string
}

/**
 * Controlled single-select content formats ("体裁分类").
 * Customize these categories to fit your own blog structure.
 */
export const POST_CATEGORIES = [
  '学习笔记',
  '见闻纪要',
  '工具评测',
  '实践记录',
  '日志随笔',
  '优质转载',
] as const

/**
 * Minimum number of posts a non-core divergent tag page needs before it is
 * indexed by search engines and included in sitemap-0.xml.
 */
export const MIN_INDEXED_TAG_POSTS = 3

export type PostCategory = (typeof POST_CATEGORIES)[number]

export const POST_CATEGORY_DEFS: readonly CategoryMeta[] = [
  {
    name: '学习笔记',
    description: '系统性知识梳理、课程/书籍/论文精读与技术原理拆解',
  },
  {
    name: '见闻纪要',
    description: '行业大会、播客、视频访谈总结与一线观点观察',
  },
  {
    name: '工具评测',
    description: '工具、开源项目与服务推荐盘点、横向选型对比与真实体验',
  },
  {
    name: '实践记录',
    description: '动手搭建、环境配置、排错踩坑与工程实战复盘',
  },
  {
    name: '日志随笔',
    description: '日常动态速记与阶段性个人思考随笔',
  },
  {
    name: '优质转载',
    description: '忠实署名收录的外部深度好文全文转载',
  },
] as const

export const TAG_GROUPS = [
  '技术与工程',
  '工具与创作',
  '阅读与思考',
] as const

export type TagGroup = (typeof TAG_GROUPS)[number]

/**
 * Recommended high-level anchor topics ("核心主题").
 * Posts may freely use any additional divergent tags (tools, models, protocols,
 * specific concepts, etc.) without registering them here.
 */
export const CORE_TAGS = [
  '技术开发',
  'AI 应用',
  '开发与运维',
  '效率工具',
  '内容创作',
  '设计排版',
  '阅读思考',
  '个人成长',
] as const

export type CoreTag = (typeof CORE_TAGS)[number]

export const CORE_TAG_DEFS: readonly TagMeta[] = [
  {
    name: '技术开发',
    group: '技术与工程',
    description: '编程语言、前后端架构、算法原理与软件工程实践',
  },
  {
    name: 'AI 应用',
    group: '技术与工程',
    description: '大语言模型、智能体工作流、AI 编程与多模态应用探索',
  },
  {
    name: '开发与运维',
    group: '技术与工程',
    description: '博客搭建、Git 工作流、容器部署、自动化脚本与系统调优',
  },
  {
    name: '效率工具',
    group: '工具与创作',
    description: '知识管理、信息聚合、编辑器配置与日常效率工作流',
  },
  {
    name: '内容创作',
    group: '工具与创作',
    description: '写作方法、文档工程、图文与多媒体内容制作流程',
  },
  {
    name: '设计排版',
    group: '工具与创作',
    description: '中英文排版规范、界面设计、字体排印与阅读体验优化',
  },
  {
    name: '阅读思考',
    group: '阅读与思考',
    description: '书籍精读、长文摘录、书评反思与跨学科知识连接',
  },
  {
    name: '个人成长',
    group: '阅读与思考',
    description: '认知方法论、时间管理、阶段复盘与生活随想',
  },
] as const

/**
 * Pure format labels that belong in `category` rather than `tags`.
 */
export const DISALLOWED_FORMAT_TAGS = [
  ...POST_CATEGORIES,
  '读书笔记',
  '工具分享',
  '实用工具',
  '资源分享',
  '技术实践',
  '每日记录',
  '随笔杂谈',
  '好文转载',
] as const

/**
 * Canonical spelling hints for common casing/spacing variants of technical terms.
 * Used for gentle lint warnings only — never blocks new divergent tags.
 */
const TAG_ALIAS_HINTS: Record<string, string> = {
  astro: 'Astro',
  github: 'GitHub',
  ios: 'iOS',
  javascript: 'JavaScript',
  macos: 'macOS',
  markdown: 'Markdown',
  nodejs: 'Node.js',
  openai: 'OpenAI',
  typescript: 'TypeScript',
  webp: 'WebP',
}

export const CATEGORY_META_MAP = new Map<string, CategoryMeta>(
  POST_CATEGORY_DEFS.map(item => [item.name, item]),
)

export const TAG_META_MAP = new Map<string, TagMeta>(
  CORE_TAG_DEFS.map(item => [item.name, item]),
)

const CATEGORY_SET = new Set<string>(POST_CATEGORIES)
const CORE_TAG_SET = new Set<string>(CORE_TAGS)
const DISALLOWED_FORMAT_TAG_SET = new Set<string>(DISALLOWED_FORMAT_TAGS)

export function isValidCategory(value: string): value is PostCategory {
  return CATEGORY_SET.has(value)
}

export function isCoreTag(value: string): value is CoreTag {
  return CORE_TAG_SET.has(value)
}

export function isDisallowedFormatTag(value: string): boolean {
  return DISALLOWED_FORMAT_TAG_SET.has(value)
}

const INVALID_TAG_CHAR_RE = /[/\\?#]/

export function hasInvalidTagChars(value: string): boolean {
  return INVALID_TAG_CHAR_RE.test(value)
}

export function normalizeTagKey(tag: string): string {
  return tag.trim().toLowerCase().replace(/[\s\-_]+/g, '')
}

export function getTagAliasHint(tag: string): string | undefined {
  const canonical = TAG_ALIAS_HINTS[normalizeTagKey(tag)]
  return canonical && canonical !== tag
    ? canonical
    : undefined
}
