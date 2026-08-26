# Website Testing Phase Plan

## Overview
Comprehensive testing plan for the Astro-based personal website covering all pages, components, and functionality. The site includes blog, projects, docs, search, and layout systems.

## Website Structure to Test

### Pages (12 routes)
| Route | Type | Description |
|-------|------|-------------|
| `/` | Home | Hero, featured posts/projects |
| `/blog` | Blog Index | Post list, tag filters, search |
| `/blog/[slug]` | Blog Post | Full post with TOC, prev/next, related |
| `/blog/tags/[tag]` | Tag Filter | Posts filtered by tag |
| `/projects` | Projects Index | Grid, featured section, tech filters |
| `/projects/[slug]` | Project Detail | Full project with tech stack, links |
| `/projects/[tech]` | Tech Filter | Projects filtered by technology |
| `/docs` | Docs Index | Documentation landing |
| `/docs/[slug]` | Doc Page | Content with sidebar navigation |
| `/about` | About | Profile, skills, experience |
| `/contact` | Contact | Email, social links, PGP key |
| `/search` | Search | Pagefind-powered search UI |

### Components (22 total)
- **Layout**: Header, Footer, MainLayout, ThemeToggle
- **UI**: Button, Card, Tag, CodeBlock, Avatar
- **Projects**: ProjectCard
- **Blog**: BlogCard, BlogList, PostMeta, TableOfContents
- **Docs**: DocSidebar
- **Animations**: TypewriterText, CodeEditorLines, BlinkingCursor

## Testing Categories

### 1. Functional Testing

#### 1.1 Navigation & Routing
- [ ] All 12 routes return 200 OK
- [ ] Header navigation links work correctly
- [ ] Footer navigation links work correctly
- [ ] Blog pagination (if implemented)
- [ ] Project detail pages load from correct slugs
- [ ] Tech filter pages load with correct slugified URLs
- [ ] Doc sidebar navigation works
- [ ] 404 handling for invalid routes

#### 1.2 Projects Section
- [ ] All 16 projects display on `/projects`
- [ ] Featured projects (12) show in featured section
- [ ] Regular projects (4) show in "All Projects" section
- [ ] Project cards show: title, description, tech tags, GitHub link, featured badge
- [ ] Tech filter buttons: "All" + 72 tech tags work
- [ ] Filter by tech shows correct subset
- [ ] Project detail pages: hero image, dates, tech stack, GitHub/demo links
- [ ] Long description renders HTML correctly
- [ ] Thumbnails load (SVG placeholders)

#### 1.3 Blog Section
- [ ] Blog index shows all posts (2 existing)
- [ ] Tag filter buttons work
- [ ] Tag filter pages show correct posts
- [ ] Blog post page: title, date, tags, description, cover
- [ ] Table of Contents generates from headings
- [ ] TOC links scroll to correct sections
- [ ] Prev/Next post navigation works
- [ ] Related posts show (max 3, by shared tags)
- [ ] Reading time displays
- [ ] Code blocks syntax highlight (Shiki)

#### 1.4 Docs Section
- [ ] Docs index lists all docs (2 existing)
- [ ] Doc page renders markdown content
- [ ] Sidebar shows all docs with correct order
- [ ] Active doc highlighted in sidebar
- [ ] In-page anchor links work

#### 1.5 Search (Pagefind)
- [ ] Search UI loads on `/search`
- [ ] Search input accepts queries
- [ ] Results display with title, excerpt, URL
- [ ] Keyboard shortcut `/` focuses search input
- [ ] Results link to correct pages
- [ ] No results state shows message

#### 1.6 Theme System
- [ ] Dark/light toggle works
- [ ] Theme persists across page reloads (localStorage)
- [ ] System preference detection works
- [ ] All components adapt to theme
- [ ] CSS variables update correctly

#### 1.7 Contact Page
- [ ] Email link opens mail client
- [ ] Social links (GitHub, LinkedIn, Twitter, RSS) open correctly
- [ ] PGP key code block displays
- [ ] Copy button for PGP key (if implemented)

### 2. UI/Visual Testing

#### 2.1 Responsive Design
Test at breakpoints:
- [ ] Mobile: 375px, 414px
- [ ] Tablet: 768px, 1024px
- [ ] Desktop: 1440px, 1920px
- [ ] Projects grid: 1 col (mobile), 2 col (tablet), 3 col (desktop)
- [ ] Blog grid: responsive columns
- [ ] Navigation: hamburger menu on mobile
- [ ] Sidebar: collapses on mobile

#### 2.2 Dark/Light Mode
- [ ] All pages render correctly in dark mode
- [ ] All pages render correctly in light mode
- [ ] Syntax highlighting themes: One Dark Pro (dark), GitHub Light (light)
- [ ] Code blocks readable in both themes
- [ ] Images/thumbnails work in both themes
- [ ] Form inputs styled in both themes

#### 2.3 Animations
- [ ] Blinking cursor on hero/typewriter elements
- [ ] Typewriter text effect on home page
- [ ] Code editor line reveal on scroll
- [ ] Hover effects on cards, buttons, links
- [ ] Respects `prefers-reduced-motion`

#### 2.4 Typography & Spacing
- [ ] Consistent font sizes across pages
- [ ] Proper heading hierarchy (h1→h6)
- [ ] Code font (JetBrains Mono) for code elements
- [ ] Consistent spacing/margins
- [ ] Line lengths readable (max-width on prose)

### 3. Content Validation

#### 3.1 Projects Content
- [ ] All 13 new projects have correct data
- [ ] GitHub URLs valid and accessible
- [ ] Tech tags consistent and meaningful
- [ ] Dates in ISO format (YYYY-MM-DD)
- [ ] Featured flags: 12 security projects = true, 1 ML = false
- [ ] Thumbnails exist at `/images/projects/*.jpg`

#### 3.2 Blog Content
- [ ] Frontmatter valid for all posts
- [ ] Dates parse correctly
- [ ] Tags normalized (lowercase, no duplicates)
- [ ] Descriptions present
- [ ] Cover images (if any) exist

#### 3.3 Docs Content
- [ ] Frontmatter valid
- [ ] sidebar_position unique and sequential
- [ ] Content renders without errors

#### 3.4 Meta & SEO
- [ ] Each page has unique title
- [ ] Meta descriptions present
- [ ] Open Graph tags (og:title, og:description, og:image)
- [ ] Canonical URLs
- [ ] RSS feed at `/rss.xml` valid
- [ ] Sitemap at `/sitemap-index.xml` valid

### 4. Performance Testing

#### 4.1 Build Metrics
- [ ] `npm run build` completes without errors
- [ ] Build time < 60 seconds
- [ ] Output size reasonable
- [ ] No TypeScript errors
- [ ] No Astro content collection errors

#### 4.2 Runtime Performance
- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 90
- [ ] Lighthouse Best Practices > 90
- [ ] Lighthouse SEO > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1

#### 4.3 Assets
- [ ] Images optimized (SVG placeholders are lightweight)
- [ ] CSS minified
- [ ] JS minified
- [ ] Fonts loaded efficiently
- [ ] No console errors in production build

### 5. Accessibility Testing

#### 5.1 Semantic HTML
- [ ] Proper heading hierarchy
- [ ] Landmarks (header, main, footer, nav, aside)
- [ ] Lists use `<ul>`/`<ol>`
- [ ] Forms have labels
- [ ] Buttons use `<button>` not `<div>`

#### 5.2 ARIA & Keyboard
- [ ] Focus visible on all interactive elements
- [ ] Skip to main content link
- [ ] Theme toggle has aria-label
- [ ] Search input has aria-label
- [ ] Navigation menus keyboard accessible
- [ ] Modal/dropdown focus trapping (if any)

#### 5.3 Color Contrast
- [ ] Text meets WCAG AA (4.5:1 normal, 3:1 large)
- [ ] UI elements meet WCAG AA (3:1)
- [ ] Focus indicators visible
- [ ] Both themes tested

#### 5.4 Images & Media
- [ ] All images have alt text (or empty for decorative)
- [ ] Thumbnails have empty alt (decorative)
- [ ] SVGs have appropriate roles

### 6. Cross-Browser Testing

Test in:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

### 7. Edge Cases & Error Handling

- [ ] Empty states: no projects, no blog posts, no search results
- [ ] Missing thumbnail fallback
- [ ] Invalid date handling
- [ ] Long content overflow handling
- [ ] Special characters in tech tags (URL encoding)
- [ ] Very long project descriptions
- [ ] Missing optional fields (demo, endDate, cover)

## Testing Execution Plan

### Phase 1: Automated Checks (Pre-commit)
```bash
npm run check        # TypeScript + Astro validation
npm run build        # Production build
npm run lint         # If configured
```

### Phase 2: Local Visual Testing
```bash
npm run dev          # Start dev server
npm run preview      # Preview production build
```

### Phase 3: Manual Testing Checklist
Execute all items in Sections 1-7 above.

### Phase 4: Lighthouse Audit
```bash
npm run preview &
lighthouse http://localhost:4321 --output=json --output-path=./lighthouse-report.json
```

### Phase 5: Cross-Browser
Use BrowserStack or local browsers for Section 6.

## Validation Commands

```bash
# Type checking
npx astro check

# Build verification
npm run build

# Content sync
npx astro sync

# Lint (if available)
npm run lint

# Preview production build
npm run preview
```

## Known Issues to Verify Fixed
- [ ] Pagefind search loads without Vite import error
- [ ] Blog post dates render without `.toLocaleDateString is not a function`
- [ ] Project slugs use `project.id` not `project.slug`
- [ ] Tech filter URLs are slugified (no special chars)
- [ ] Contact page CodeBlock imports correctly
- [ ] Date fields use `z.coerce.date()` in schema

## Test Data
- 16 projects (3 original + 13 new)
- 2 blog posts
- 2 docs
- 72 unique tech tags
- 12 featured projects

## Success Criteria
- All 128 pages build successfully
- Zero console errors in production
- All functional tests pass
- Lighthouse scores > 90 across all categories
- No accessibility violations (WCAG AA)
- Responsive at all breakpoints
- Dark/light mode works perfectly

## Rollback Plan
If critical issues found:
1. Revert to previous working commit
2. Identify root cause
3. Fix and re-test
4. Deploy only after full validation