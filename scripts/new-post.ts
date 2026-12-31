/**
 * Create a new post with frontmatter aligned to repo conventions.
 * Usage:
 *   pnpm new-post <title> [--category <category>] [--tag <tag1,tag2>] [--collection <slug>]
 */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join } from 'node:path'
import process from 'node:process'
import { themeConfig } from '../src/config'
import {
  CORE_TAGS,
  getTagAliasHint,
  hasInvalidTagChars,
  isCoreTag,
  isDisallowedFormatTag,
  isValidCategory,
  POST_CATEGORIES,
} from '../src/taxonomy'

function getArgValue(flag: string): string {
  const index = process.argv.indexOf(flag)
  return index !== -1 && process.argv[index + 1]
    ? process.argv[index + 1]
    : ''
}

// Process file path
const rawPath = process.argv[2] && !process.argv[2].startsWith('--')
  ? process.argv[2]
  : 'new-post'
const baseName = basename(rawPath).replace(/\.md$/, '')
const targetFile = extname(rawPath) === '.md'
  ? rawPath
  : `${rawPath}.md`
const fullPath = join('src/content/posts', targetFile)

// Check if file already exists
if (existsSync(fullPath)) {
  console.error(`❌ File already exists: ${fullPath}`)
  process.exit(1)
}

const category = getArgValue('--category') || POST_CATEGORIES[0]
if (!isValidCategory(category)) {
  console.error(`❌ Invalid category "${category}". Allowed: ${POST_CATEGORIES.join(', ')}`)
  process.exit(1)
}

const rawTagArg = getArgValue('--tag')
const tags = rawTagArg
  ? rawTagArg.split(',').map(s => s.trim()).filter(Boolean)
  : [CORE_TAGS[0]]

for (const tag of tags) {
  if (hasInvalidTagChars(tag)) {
    console.error(`❌ Tag "${tag}" cannot contain URL/path-reserved characters (/ \\ ? #).`)
    process.exit(1)
  }
  if (isDisallowedFormatTag(tag)) {
    console.error(`❌ "${tag}" is a content-format label — pass it via --category instead of --tag.`)
    process.exit(1)
  }
  const aliasHint = getTagAliasHint(tag)
  if (aliasHint) {
    console.warn(`⚠️ Tag "${tag}" has preferred spelling "${aliasHint}".`)
  }
}

const collection = getArgValue('--collection')

// Create directory structure
mkdirSync(dirname(fullPath), { recursive: true })

// Prepare file content
// - title quoted: unquoted titles break YAML when they contain ': ', '#', '{', …
// - published as local YYYY-MM-DD: display paths format via UTC ISO strings,
//   so an ISO datetime scaffolded before 08:00 Beijing time would render as
//   the previous day
// - description empty on purpose: author fills a one-line summary,
//   hard cap 300 chars enforced by src/content.config.ts
const now = new Date()
const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
const collectionLines = collection
  ? `collection: ${collection}\n`
  : ''

const content = `---
title: ${JSON.stringify(baseName)}
published: ${localDate}
description: ''
updated: ''
category: ${category}
tags: [${tags.join(', ')}]
${collectionLines}draft: false
pin: 0
toc: ${themeConfig.global.toc}
abbrlink: ''
---
`

const coreCount = tags.filter(isCoreTag).length
const divergentCount = tags.length - coreCount

// Write to file
try {
  writeFileSync(fullPath, content)
  console.log(`✅ Post created: ${fullPath} (${category} | ${tags.join(', ')} [${coreCount} core, ${divergentCount} divergent])`)
}
catch (error) {
  console.error('❌ Failed to create post:', error)
  process.exit(1)
}
