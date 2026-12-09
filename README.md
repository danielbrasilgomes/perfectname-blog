# PerfectName Blog

Static blog for **blog.perfectname.net**, built with [Astro](https://astro.build) and written in Markdown.
Every article links back to the tools at [perfectname.net](https://perfectname.net).

- English at the root (`/slug/`), Portuguese under `/pt/` and Spanish under `/es/`.
- On the first visit the page follows the browser language; picking EN/PT/ES in the header is remembered.
- Each page declares its translations with `hreflang`, plus `BlogPosting` and `FAQPage` structured data.
- No server code, no secrets: the build output is plain HTML and CSS.

## Requirements

Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # type and content checks
npm run build    # output in dist/
npm run preview  # serves dist/
```

## Writing a post

Create one file per language with the **same file name** (the file name is the URL):

```
src/content/posts/en/my-new-post.md   ->  /my-new-post/
src/content/posts/pt/my-new-post.md   ->  /pt/my-new-post/
src/content/posts/es/my-new-post.md   ->  /es/my-new-post/
```

A language can be left out; the switcher then only shows the languages that exist.

Front matter (checked at build time by `src/content.config.ts`):

```yaml
---
title: "How to Choose a Business Name That Sticks"     # max 120 chars
description: "Shown in search results and on the cards." # max 240 chars
tag: business          # business | baby | usernames | passwords | projects
date: 2026-06-01
updated: 2026-07-15    # optional
readingTime: 5         # minutes
cta:                   # optional; without it a default call to action is shown
  title: "Need name ideas?"  # optional
  text: "PerfectName generates 10 AI ideas in seconds. Free, no account needed."
  label: "Generate business names free"
  href: "https://perfectname.net/?tool=business"
faq:                   # optional; also published as FAQPage structured data
  - q: "Question?"
    a: "Answer."
draft: false           # true hides the post from the build
---

Article body in Markdown. Start sections with `##`.
```

Tool links on the main site: `https://perfectname.net/?tool=business` (also `baby`, `project`, `username`, `password`, `logo`).

## Project layout

```
src/
  content/posts/<locale>/*.md   articles
  content.config.ts             front matter schema
  i18n.ts                       interface strings and URL helpers
  layouts/Base.astro            head, SEO tags, header, footer
  components/PostCard.astro     article card
  pages/[...path].astro         home page and article pages, all languages
  pages/404.astro
  styles/blog.css               PerfectName palette
public/                         favicon, robots.txt
netlify.toml                    build settings and security headers
```

## Deploy (Netlify)

1. Create a Netlify site from this repository. Build settings come from `netlify.toml`
   (`npm run build`, publish `dist`, Node 22).
2. In **Domain management**, add the custom domain `blog.perfectname.net`.
3. At the DNS provider of `perfectname.net`, add a `CNAME` record: `blog` → `<site-name>.netlify.app`
   (Netlify DNS users: Netlify adds it automatically). HTTPS is issued automatically.
4. The sitemap is published at `/sitemap-index.xml`; submit it in Google Search Console.
