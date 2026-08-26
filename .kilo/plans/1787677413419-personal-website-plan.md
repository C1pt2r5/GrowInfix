# Personal Website Implementation Plan

## Overview
Build a professional personal website with Astro featuring a code editor aesthetic, subtle animations, and full-featured blog/projects/docs sections.

## Tech Stack
- **Framework**: Astro 5.x (static site generation)
- **Styling**: Tailwind CSS 3.x with dark mode
- **Content**: Astro Content Collections (Markdown + JSON)
- **Animations**: Custom CSS/JS components (cursor blink, typing effects)
- **Search**: Pagefind (static search, no external dependency)
- **Deployment**: Configurable (Vercel/Netlify/GitHub Pages ready)

## Project Structure
```
src/
├── components/
│   ├── ui/              # Button, Card, Tag, Avatar, CodeBlock
│   ├── layout/          # Header, Footer, MainLayout, ThemeToggle
│   ├── blog/            # BlogCard, BlogList, PostMeta, TableOfContents
│   ├── projects/        # ProjectCard, ProjectGrid, ProjectDetail
│   ├── docs/            # DocSidebar, DocContent, DocNav
│   └── animations/      # TypewriterCursor, CodeEditorLines, BlinkingCursor
├── content/
│   ├── blog/            # *.md (frontmatter: title, date, tags, description, draft)
│   ├── projects/        # *.json (title, description, tech, links, featured, thumbnail)
│   └── docs/            # *.md (frontmatter: title, sidebar_position, description)
├── layouts/
│   ├── BaseLayout.astro
│   ├── BlogLayout.astro
│   ├── ProjectLayout.astro
│   └── DocLayout.astro
├── pages/
│   ├── index.astro              # Home - hero, featured posts/projects
│   ├── blog/
│   │   ├── index.astro          # Blog index with search/tags
│   │   ├── [slug].astro         # Individual post
│   │   └── tags/[tag].astro     # Tag filter pages
│   ├── projects/
│   │   ├── index.astro          # Project grid
│   │   └── [slug].astro         # Project detail
│   ├── docs/
│   │   ├── index.astro          # Doc landing
│   │   └── [slug].astro         # Doc page with sidebar
│   ├── about.astro
│   ├── contact.astro
│   ├── rss.xml.js               # RSS feed generation
│   └── search.json.js           # Pagefind search index
├── styles/
│   ├── global.css               # Tailwind imports, CSS variables
│   ├── themes.css               # Light/dark theme variables (VS Code inspired)
│   └── animations.css           # Keyframes for cursor, typing, fade-in
├── utils/
│   ├── content.ts               # Content collection helpers
│   ├── date.ts                  # Date formatting
│   ├── reading-time.ts          # Reading time calculation
│   ├── toc.ts                   # Table of contents generation
│   └── search.ts                # Search utilities
└── config/
    ├── site.ts                  # Site metadata, navigation, social links
    └── theme.ts                 # Theme configuration
```

## Content Collections Schema

### Blog (`src/content/blog/*.md`)
```yaml
title: string
date: date
updated?: date
tags: string[]
description: string
draft?: boolean
cover?: string
readingTime?: number (auto-calculated)
```

### Projects (`src/content/projects/*.json`)
```json
{
  "title": "string",
  "description": "string",
  "longDescription": "string",
  "tech": ["string"],
  "github": "url?",
  "demo": "url?",
  "featured": "boolean",
  "thumbnail": "string",
  "startDate": "date",
  "endDate": "date?"
}
```

### Docs (`src/content/docs/*.md`)
```yaml
title: string
description: string
sidebar_position: number
```

## Animation Specifications

### Code Editor Feel (Subtle)
1. **Blinking Cursor**: CSS keyframe animation on `::after` pseudo-element
2. **Typewriter Effect**: Character-by-character reveal on hero text
3. **Line Reveal**: Staggered fade-in for code blocks on scroll (IntersectionObserver)
4. **Syntax Highlight**: Shiki integration with line highlighting
5. **Hover Effects**: Subtle glow on code blocks, button press animations

### Theme Colors (VS Code Inspired)
- **Dark**: `#1e1e1e` background, `#d4d4d4` text, `#007acc` accent
- **Light**: `#ffffff` background, `#333333` text, `#007acc` accent
- **Syntax**: One Dark Pro / GitHub Light themes via Shiki

## Key Features Implementation

### 1. Blog System
- Content collections with type-safe frontmatter
- Tag-based filtering with dynamic routes
- Reading time calculation (words/200)
- Auto-generated table of contents from headings
- RSS 2.0 feed at `/rss.xml`
- Previous/Next post navigation
- Related posts by tags

### 2. Project Showcase
- Featured projects on home page
- Filterable grid by technology
- Project detail page with gallery, tech stack, links
- JSON-based for easy maintenance

### 3. Documentation
- Hierarchical sidebar navigation
- Auto-generated from frontmatter `sidebar_position`
- In-page anchor linking
- Edit on GitHub link

### 4. Search
- Pagefind integration for static full-text search
- Search UI in blog index and docs
- Keyboard shortcut (Cmd/Ctrl + K)

### 5. Theme System
- CSS custom properties for colors
- System preference detection
- Manual toggle with localStorage persistence
- Smooth transitions between themes

## Configuration Files
- `astro.config.mjs` - Astro config, integrations (Tailwind, MDX, Sitemap)
- `tailwind.config.mjs` - Custom theme, dark mode class strategy
- `tsconfig.json` - Strict TypeScript
- `package.json` - Scripts: dev, build, preview, sync

## Validation Checklist
- [ ] `npm run dev` - Local development works
- [ ] `npm run build` - Production build succeeds
- [ ] `npm run preview` - Preview production build
- [ ] Lighthouse score > 90 (Performance, Accessibility, SEO)
- [ ] Dark/light toggle persists across sessions
- [ ] Animations respect `prefers-reduced-motion`
- [ ] All pages responsive (mobile, tablet, desktop)
- [ ] Search works offline (Pagefind)
- [ ] RSS feed validates
- [ ] No TypeScript errors
- [ ] Content collections type-check

## Open Decisions (To Confirm)
1. **Deployment target** - Will configure adapters once decided
2. **Analytics** - Add Plausible/Umami/GA? (Can add later)
3. **Comments** - Giscus/Utterances for blog? (Can add later)
4. **Contact form** - Formspree/Netlify Forms/EmailJS? (Can add later)

## Implementation Order
1. Project setup + Tailwind + Content Collections
2. Base layout, theme system, header/footer
3. Home page with hero animations
4. Blog system (collections, index, post, tags, RSS, search)
5. Projects system (collections, grid, detail)
6. Docs system (collections, sidebar, content)
7. About/Contact pages
8. Polish animations, accessibility, SEO
9. Build optimization, deployment config