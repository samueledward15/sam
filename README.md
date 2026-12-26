# sam.

Samuel Edward's portfolio — *I make hard things simple.*

- Next.js (App Router) + Tailwind v4 + Framer Motion, deployed on Vercel
- Identity tokens: `src/app/globals.css`
- Sections (one per desk object): `src/content/sections.ts`
- The desk: `src/components/Desk.tsx` (placeholder until the final illustration)

## Adding content

One file per item: `content/<section>/<slug>.mdx` (section = engineering, content, siraj, apps, finance, teaching, research, ideas).

```yaml
---
title: Z-Youtubian
summary: One or two sentences for the card.
kind: Channel            # Video, Photography, Design, App, Article…
date: 2026-11            # optional, only sorts the cards (never shown)
role: Creator, editor    # optional
tags: [YouTube, Editing] # optional, shown as Tools
youtube: VIDEO_ID        # optional, embedded at the top + used as the card thumbnail
cover: /work/x/cover.jpg # optional image under /public
links:                   # optional buttons
  - { label: Watch on YouTube, url: https://… }
featured: true           # optional, shown first
lang: ar                 # optional, for Arabic pieces
---
The story, in Markdown. Inside it you can use <YouTube id="…" /> and <Figure src="…" alt="…" caption="…" />.
```
