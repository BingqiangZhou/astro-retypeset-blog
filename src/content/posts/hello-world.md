---
title: 欢迎使用 retypeset-zh：排版与扩展语法演示
published: 2026-01-01
description: 一篇精简的示例文章，展示 retypeset-zh 的中文字体排印、代码块、数学公式、Mermaid 图表与自定义提示框效果。
category: 学习笔记
tags:
  - 设计排版
  - Markdown
  - Astro
collection: getting-started
collectionOrder: 1
pin: 10
toc: true
abbrlink: hello-world
---

欢迎使用 **retypeset-zh**。这是一篇示例文章，用于展示主题内置的中文排版与常用 Markdown 扩展能力。确认效果后，你可以直接删除本文件并开始写作。

## 排版与引用

中文与英文、数字混排时会自动应用柔和的字距与行高，支持亮色与暗色双主题切换（点击侧边或顶部的主题切换按钮体验）。

> 好的排版应当退居文字之后，让阅读本身成为主角。

---

## 代码高亮与一键复制

内置 Shiki 双色主题（`github-light` / `github-dark`），鼠标悬停即可一键复制：

```ts
import { themeConfig } from '@/config'

export function greet(name: string): string {
  return `Hello, ${name}! Welcome to ${themeConfig.site.title}.`
}
```

---

## 数学公式（KaTeX）

支持行内公式 $E = mc^2$ 与块级公式（在 `src/config.ts` 中可通过 `global.katex` 开关）：

$$
\int_{-\infty}^{+\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

---

## 图表渲染（Mermaid）

```mermaid
flowchart LR
  Write["Markdown 写作"] --> Build["Astro 7 构建"]
  Build --> Search["Pagefind 搜索索引"]
  Build --> Deploy["GitHub Pages / Vercel"]
```

---

## 自定义提示框

支持 `note`、`tip`、`important`、`warning`、`caution` 五种容器指令：

:::note
这是一条普通提示框（`:::note`），适合补充背景说明。
:::

:::tip[自定义标题]
支持在方括号中指定标题，用于给出最佳实践或快捷建议。
:::

:::warning
修改 `src/config.ts` 中的 `site.url` 与 `site.base` 后，请重新执行 `pnpm build` 以确保 Sitemap、RSS 与 OG 卡片地址正确。
:::

---

## 表格样式

| 功能 | 实现方式 | 说明 |
| --- | --- | --- |
| 全文检索 | 静态索引 + Pagefind | 首屏 SSR 与静态元数据即时驱动年份/体裁/多标签分面筛选，按需加载 Pagefind 全文搜索 |
| 合集导航 | Content Collections | 自动聚合章节目录与上下篇跳转 |
| 分享卡片 | astro-og-canvas | 构建期自动为每篇文章生成 OG 图片 |
| 图片优化 | WebP + 固有尺寸 | 构建期自动补齐宽高与懒加载，避免布局偏移 |
