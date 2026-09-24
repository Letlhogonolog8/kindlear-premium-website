# Repository Guidelines

## Project Overview

**Kindleah InvePro Premium Website** — a static multi-page marketing website for an academic, research, and business support services company. No build tools, no frameworks, no package manager.

## Project Structure & Module Organization

```
kindleah-premium-website/
├── index.html                    # Home page (stats strip, review invitation)
├── services.html                 # Services listing (cards link to detail pages)
├── thesis-research-support.html  # Service detail pages share one layout:
├── business-compliance.html      #   hero, what's included + price panel,
├── business-plans.html           #   steps, FAQ, CTA. <body data-section="services.html">
├── safety-file.html              #   keeps "Services" highlighted in the nav.
├── pricing.html                  # Pricing tiers + FAQ
├── about.html                    # About page + academic integrity statement
├── contact.html                  # Contact form (Netlify Forms or WhatsApp) + details
├── thank-you.html                # Form success page (form action)
├── review.html / review-thanks.html  # Client review form (Netlify Forms, moderated)
├── style.css                     # Single shared stylesheet
├── script.js                     # Single shared JS file
└── assets/                       # Images and brand assets (logo1.png, og-image.jpg, favicon.png, *.jpg)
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
- `script.js` handles scroll-reveal, the mobile nav, active nav link, the testimonial slider and contact form validation
- Icons are inline SVG (Lucide style, `stroke="currentColor"`) inside `.icon` / `.stat-icon` spans — no emoji

## Scroll-Reveal Animation System

Add `.reveal` to any element to animate it in on scroll. Stagger siblings with `.delay-1`, `.delay-2`, `.delay-3`. The class `.active` is toggled by `script.js` — do not add it manually in HTML.

## WhatsApp Integration

All CTA buttons, the floating button and the contact form's WhatsApp option use `https://wa.me/27844770485`. To change the phone number, search all files for `27844770485` and replace with the new international number (no `+` prefix).

```powershell
# Find all occurrences
findstr /s "27844770485" *.html
```

## Contact Form

`contact.html` posts to **Netlify Forms** (`data-netlify="true"`, honeypot `bot-field`, redirect to `thank-you.html`). It only delivers submissions when the site is hosted on Netlify; enable email notifications under Site settings → Forms. Locally the POST fails (the static server does not accept it) — this is expected. The "Send via WhatsApp instead" button works everywhere.

## Client Reviews

`review.html` posts to Netlify Forms (form name `review`). Reviews are **moderated**: they arrive in the Netlify dashboard (Forms → review) and are not published automatically. To publish approved reviews, add `.testimonial-card` figures inside a `.slider` / `.testimonial-track` block on `index.html` (styles and slider JS already exist; see git history for the original markup) and replace the `.review-invite` callout or place the slider above it.
