<div align="center">

# philipscheer.github.io

**A bilingual, recruiter-first developer portfolio — with a blog, a Tech Radar series, an engineering playbook and a playable career game.**

Static Next.js · zero servers · deployed to GitHub Pages for free.

[![Deploy](https://github.com/philipscheer/philipscheer.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/philipscheer/philipscheer.github.io/actions/workflows/deploy.yml)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**[🌐 Live site](https://philipscheer.github.io)** · **[🎮 Play my career](https://philipscheer.github.io/en/play/)** · **[📰 Tech Radar](https://philipscheer.github.io/en/articles/)**

<a href="https://philipscheer.github.io/en/play/">
  <img src="docs/career-quest.gif" alt="Career Quest gameplay: the pixel-art character walks through his career, collects a skill gem, beats the first boss with a quiz answer and unlocks player achievements" width="720">
</a>

<sub>🎮 <b>Career Quest</b>: walk through 20+ years of career, collect skills, beat real challenges and unlock achievements. Canvas 2D, zero dependencies.</sub>

⭐ If this repo gives you ideas for your own portfolio, a star helps others find it.

</div>

---

## ✨ Why this portfolio is different

Most developer portfolios are a single page with a list of skills. This one is built around **what recruiters and clients actually need to decide**, and it ships everything as a static export.

| | Feature | Details |
|---|---|---|
| 🎯 | **For Recruiters hub** | One page with role fit, availability, resume download and a "schedule a 20-min call" CTA |
| 🌎 | **Bilingual (EN / PT)** | Locale routing via `src/app/[locale]/`, all copy in i18n dictionaries |
| 📝 | **Markdown blog + Tech Radar** | Drop `{slug}.{locale}.md` files — list, routes, sitemap and RSS are generated at build |
| 🎮 | **Career Quest game** | A playable pixel-art canvas game that walks through the career, with 14 player achievements. See [`docs/game-gdd.md`](docs/game-gdd.md) |
| 🧰 | **Engineering Playbook** | Downloadable templates: `design.md`, ADR, RFC |
| 🖼️ | **Generated OG images** | Per-page social cards from `src/app/og/` |
| 📈 | **Privacy-friendly analytics** | Cookie-less Umami + conversion events, all optional |
| 🌗 | **Light / dark theme** | Follows the OS preference, custom brand palette — see [`design.md`](design.md) |
| 🚀 | **Free hosting** | GitHub Actions → GitHub Pages, no server, no database |

## 🗺️ Pages

Home · For Recruiters · About · Experience · Projects & Case Studies · Technical Leadership · Articles · Playbook · Resume · Speaking · Contact · Play

## 🏗️ Project structure

```
src/
├── app/
│   ├── [locale]/            # pages (en, pt)
│   ├── og/                  # Open Graph image generation
│   └── sitemap.ts           # generated sitemap
├── components/
├── content/                 # i18n dictionaries — all site copy lives here
│   ├── articles/            # blog posts: {slug}.{locale}.md
│   └── testimonials.ts      # verbatim recommendations (hidden while empty)
└── lib/integrations.ts      # optional third-party integrations
public/
├── resume/                  # resume PDFs (EN / PT)
└── playbook/                # downloadable engineering templates
scripts/publish-content.ps1  # publish content via branch + PR + merge
.github/workflows/deploy.yml # build + deploy to GitHub Pages
```

## 🚀 Getting started

```bash
npm install
npm run dev    # http://localhost:3000/en/
npm run build  # static export to ./out
```

## ✍️ Writing an article

Create `src/content/articles/my-slug.en.md` and `my-slug.pt.md`:

```markdown
---
title: "My article"
description: "One-line summary for cards and SEO"
date: "2026-12-01"
tags: ["architecture", "ai"]
featured: true   # optional
---

Content in Markdown (Mermaid diagrams supported).
```

The build picks it up automatically: list, routes, sitemap and RSS feeds (`/en/feed.xml`, `/pt/feed.xml`). Slugs starting with `tech-radar-` are grouped into the **Tech Radar** series.

To publish, run `./scripts/publish-content.ps1`. It opens a PR from `origin/master` with the new files and merges it, without touching your current branch (`-DryRun` to preview, `-NoMerge` to leave the PR open).

## ☁️ Deploy

Every push to `master` triggers [`deploy.yml`](.github/workflows/deploy.yml), which builds the static export and publishes it to GitHub Pages.

> In **Settings → Pages**, set **Source: GitHub Actions**.

## 🔌 Integrations (all optional)

Configured with **repository variables** (Settings → Secrets and variables → Actions → Variables) and injected at build time. When a variable is empty, the feature is hidden and the site falls back to plain links.

| Variable | Service | Effect |
| --- | --- | --- |
| `UMAMI_WEBSITE_ID` | [Umami Cloud](https://cloud.umami.is) (free Hobby plan) | Cookie-less analytics + conversion events (`data-umami-event`) |
| `CALENDLY_URL` | Calendly | "Schedule a 20-min call" buttons (Home, For Recruiters, Contact) |
| `FORMSPREE_ID` | [Formspree](https://formspree.io) | Contact form on `/contact` (honeypot + spam filtering) |
| `BUTTONDOWN_USERNAME` | [Buttondown](https://buttondown.com) | Tech Radar newsletter signup on articles |

Locally: `NEXT_PUBLIC_UMAMI_WEBSITE_ID=… NEXT_PUBLIC_CALENDLY_URL=… npm run build`.

Tracked events: `schedule-click`, `resume-download`, `linkedin-click`, `email-click`, `consulting-click`, `contact-submit`, `newsletter-subscribe`, `rss-click`, `speaking-invite-click`, `repo-click`.

## 🧭 Using this as inspiration for your own site

Fork it, then:

1. Replace the copy in `src/content/` (dictionaries + articles) and the PDFs in `public/resume/`.
2. Adjust the palette in `tailwind.config.ts` / `src/app/globals.css` ([`design.md`](design.md) documents the tokens).
3. Rename the repo to `<your-user>.github.io` and enable Pages with **Source: GitHub Actions**.

The code is MIT-licensed; the personal content is not (see [License](#-license)).

## 🛣️ Roadmap

- [x] v1: Recruiter core (EN/PT): Home, For Recruiters, Experience, Case Studies, Resume, Contact
- [x] v2a: About, Technical Leadership, Articles & Insights, Engineering Playbook
- [x] v4a: OG images, generated sitemap/RSS, analytics, hiring vs consulting CTAs, newsletter, contact form, Speaking page
- [x] Career Quest game
- [ ] v2b: ES/FR/DE locales, Software Architecture page
- [ ] v3: AI Engineering page, profile photo
- [ ] v4b: Testimonials content, custom domain

## 📄 License

The **source code** (components, layouts, game engine, scripts, configuration) is released under the [MIT License](LICENSE).

The **personal content** is not covered by the MIT License and remains © Philip Scheer, all rights reserved. That includes the texts and dictionaries in `src/content/`, articles, resume PDFs, playbook documents, the Career Quest story and sprites, images and branding. Please replace it with your own if you reuse the code.

## 🤝 Connect

Built by **Philip Scheer**: [website](https://philipscheer.github.io) · [contact](https://philipscheer.github.io/en/contact/)

Found a bug or have an idea? [Open an issue](https://github.com/philipscheer/philipscheer.github.io/issues). And if the repo was useful, leave a ⭐.
