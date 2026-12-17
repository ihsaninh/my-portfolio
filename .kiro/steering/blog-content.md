---
inclusion: fileMatch
fileMatchPattern: "src/blogs/**,**/blog/**"
---

# Blog Content Guidelines

Read `docs/blog-post-rules.md` before writing. It is the source of truth.

## Blog Post Structure

Blog posts are MDX files stored in `src/blogs/<slug>.mdx`.

### Frontmatter

Each blog post must include frontmatter with gray-matter:

```mdx
---
title: "Title in Title Case"
date: YYYY-MM-DD
excerpt: "One or two sentences for cards and RSS. Under 200 characters."
tags: ["Tag One", "Tag Two", "Tag Three"]
description: "SEO description, under 160 characters."
draft: true
---
```

### Content

- Write in MDX format (Markdown + JSX)
- Code blocks are syntax-highlighted via rehype-prism-plus
- Use standard markdown headings (`##`, `###`)
- Do not create cover images. Share images are generated automatically

## MDX Components

Custom components are defined in `mdx-components.tsx`:

- `<pre>` is wrapped with a copy-code button

## SEO

- Blog SEO metadata generated via `src/shared/lib/seo/blog.ts`
- JSON-LD structured data auto-generated for articles
- Each blog page at `/blog/[slug]` with proper meta tags

## Adding a New Blog Post

1. Create `src/blogs/<slug>.mdx` with the frontmatter above
2. Keep `draft: true` until the user asks to publish. Drafts show in `next dev` only
3. Remove `draft: true` to publish. The post then appears on `/blog` (no manual registration needed)
