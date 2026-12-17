# Rules for writing blog posts

These rules apply to every post in `src/blogs/`. Read them before writing, and check the post against the checklist at the end before committing.

## 1. File and frontmatter

- One file per post: `src/blogs/<slug>.mdx`. The slug is lowercase words joined by hyphens, and matches the title.
- Frontmatter, in this order:

```yaml
---
title: "Title in Title Case"
date: YYYY-MM-DD
excerpt: "One or two sentences, shown on cards and in RSS. Under 200 characters."
tags: ["Tag One", "Tag Two"]
description: "SEO description, under 160 characters, says what the reader learns."
---
```

- Do not add a `cover` field and do not create SVG or image files. The site makes a share image for every post automatically.
- The date is the day the post is published, not a future date.
- Every new post starts with `draft: true` as the last frontmatter line, which keeps it out of the live site. It still shows in `next dev`. Remove the line only when the author asks to publish, and set the date to that day.
- `title`, `date` and `description` are checked when the site builds. A missing or invalid value fails the build and names the file.

## 2. Tags

- 3 to 5 tags. Every tag must describe what the post is actually about. Do not tag a tool the post does not discuss.
- Reuse an existing tag before inventing a new one. Use exactly these spellings:
  `Next.js`, `React`, `React Native`, `TypeScript`, `JavaScript`, `Tailwind CSS`, `Git`, `AI Agents`, `Claude Code`, `Kiro`, `OpenCode`, `Developer Workflow`, `Frontend`, `Case Study`, `Migration`, `Prompting`, `State Management`, `Testing`, `Performance`, `Accessibility`.
- Never write variants such as `Nextjs`, `NextJS`, `GIT` or `React.js`.

## 3. Confidentiality (most important)

The author works at a telecom company. Posts are public and carry his name.

- Never name the employer, its brands, its products, clients, colleagues or internal teams.
- Never include real API paths, hostnames, environment variable names, service names, internal tool names, ticket numbers, prices, customer data or screenshots of internal systems.
- Do not describe internal architecture in enough detail to map it (for example a full list of backend services, or step-by-step internal processes). Describe the pattern, not the system.
- Use made-up, generic names in code (`/orders`, `/catalog`, `getAvailability()`), and say once near the top that names and paths are made up and the code is simplified. Do not repeat that sentence in the same words across posts.
- If a post cannot make its point without internal details, do not write it.

## 4. Topics

- Rotate topics. No more than two posts in a row about AI agents. Alternate with React, Next.js, React Native, TypeScript, performance, accessibility, testing, CSS, tooling, or debugging stories.
- Each post makes one main point a reader can apply. If it repeats the main point of an existing post, pick another topic or link to the existing post instead.
- Before writing, read the titles and excerpts of the existing posts in `src/blogs/` and do not repeat their advice.

## 5. Structure

- Do not reuse the same section layout in consecutive posts. Avoid defaulting to "Rule 1 … Rule N", "Where the Agent Helped", "Verification", "The Short Version". Choose a structure that fits the content: a story, a before and after, a step-by-step guide, a comparison, a single deep dive.
- Headings must match what follows them. If a heading says "Three Examples", there are three examples under it.
- The excerpt and description must only promise what the body delivers.
- `##` for sections, `###` for subsections. Never use `#` in the body (the title is the only h1).
- Link to related existing posts with relative links, for example `[my post on briefs](/blog/stop-prompting-start-specifying)`. Check that each linked slug exists in `src/blogs/`.

## 6. Code

- Every code block has a language: `ts`, `tsx`, `js`, `bash`, `json`, `yaml`, `markdown`, `text`.
- Code must be correct as written. Every variable used is declared or obviously external, types line up, and a snippet that claims to cache something actually stores the value.
- Mark simplified code with a short comment such as `// simplified`. Keep snippets under about 25 lines.
- Do not present a team convention as a universal best practice. Say "our team uses…" when it is a choice (for example an `I` prefix on interfaces).

## 7. Diagrams

- Use a ```mermaid code block. Never create SVG or image files for diagrams.
- Prefer `flowchart TD` (top to bottom) so it fits on phones. Use `LR` only for 4 nodes or fewer.
- Start with `accTitle:` and `accDescr:` lines describing the diagram in plain words.
- Keep each line of a node label under about 35 characters. Break lines with `<br/>`. Use `<b>` only for the first line of a label.
- Do not set colours, fonts or themes. The only exception: `classDef` with `fill:#ffb95e` (orange) or `fill:#7fe0be` (mint), with `stroke:#25103d,color:#25103d`, to tell two paths apart.
- Put any sentence that does not fit in a node as a normal paragraph after the diagram.

## 8. Writing style

- English, first person, plain and specific. Write the way an engineer explains something to a colleague.
- Never use the em dash character. Use a comma, a colon, parentheses or a new sentence.
- Do not use these words or phrases: "genuinely", "honestly", "game-changer", "seamless", "leverage", "delve", "robust", "in today's fast-paced world", "it's worth noting", "at the end of the day", "not just X, but Y", "this one X has saved me more time than any …", "like a teammate's merge request".
- Avoid strings of short dramatic fragments ("It is a trap." "Perfect agent work."). One short punchy sentence per section at most.
- Do not repeat a sentence or a signature phrase that appears in another post.
- Avoid long sentences that chain several clauses with commas. Split them.
- "Middleware" is uncountable: write "two middleware platforms", not "two middlewares".
- Numbers and claims must be real. Do not invent metrics, percentages, team sizes or results. If there is no number, describe the outcome in words.

## 9. Before committing

Check every item. If one fails, fix it before committing.

- [ ] No employer, brand, product, client, colleague, real path or internal name appears anywhere (section 3).
- [ ] Tags use the spellings in section 2 and match the content.
- [ ] Every heading matches its section, and the excerpt matches the body.
- [ ] Every code block has a language, and the code is correct as written.
- [ ] Diagrams are Mermaid with `accTitle` and `accDescr`, and no image files were added.
- [ ] No em dash, and none of the banned phrases from section 8.
- [ ] Every `/blog/...` link points to an existing post.
- [ ] `bun run lint` passes and `bunx next build` succeeds.
- [ ] Commit message follows Conventional Commits, for example `feat(blog): add <topic> post`.
