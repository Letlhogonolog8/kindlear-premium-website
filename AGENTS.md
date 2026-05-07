# Repository Guidelines

## Project Overview

**Kindleah InvePro Premium Website** — a static multi-page marketing website for an academic, research, and business support services company. No build tools, no frameworks, no package manager.

## Project Structure & Module Organization

```
kindleah-premium-website/
├── index.html       # Home page
├── services.html    # Services listing
├── pricing.html     # Pricing tiers
├── about.html       # About page
├── contact.html     # Contact form + details
├── style.css        # Single shared stylesheet (577 lines)
├── script.js        # Single shared JS file (20 lines)
└── assets/          # Images and brand assets (logo.png, favicon.png, *.jpg)
```

All pages share an identical `<header>` and `<footer>` — copy the structure from `index.html` when adding a new page.

## Build, Test, and Development Commands

No build step. Open directly in a browser:

```powershell
start .\index.html
```

**Deployment targets:** Netlify, Vercel, GitHub Pages, cPanel — drag-and-drop the folder.

## Coding Style & Naming Conventions

**HTML**
- Semantic elements: `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`
- No inline styles — all styling via `style.css`

**CSS**
- Compact formatting: properties written without spaces around `:`, selectors grouped where possible
- CSS custom properties defined in `:root` (colours, shadows, radius) — always use these variables, never hardcode colours
- Class names: kebab-case (`.service-card`, `.hero-content`, `.cta-band`)
- Responsive breakpoints: `980px` (tablet) and `720px` (mobile) via `@media` at the bottom of `style.css`

**JavaScript**
- Vanilla JS only — no libraries or frameworks
- `script.js` handles two things: scroll-reveal animation and mobile nav close on link click

## Scroll-Reveal Animation System

Add `.reveal` to any element to animate it in on scroll. Stagger siblings with `.delay-1`, `.delay-2`, `.delay-3`. The class `.active` is toggled by `script.js` — do not add it manually in HTML.

## WhatsApp Integration

All CTA buttons and the floating button use `https://wa.me/27844770485`. To change the phone number, search all files for `27844770485` and replace with the new international number (no `+` prefix).

```powershell
# Find all occurrences
findstr /s "27844770485" *.html
```
