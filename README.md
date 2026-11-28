# Divyanshu Kumar — Personal Portfolio

A modular, zero-dependency personal portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript** — engineered to work identically via local `file://` and on GitHub Pages.

## Architecture
- `index.html` — Semantic page shell with strictly relative asset paths (`./styles/...`, `./data/...`, `./scripts/...`).
- `data/portfolio-data.js` — Single source of truth for bio, interests, skills, projects, academics, and contact details.
- `scripts/render.js` — DOM renderer plus theme toggle, live Bhopal IST status clock, category filter, `<dialog>` project modal, scroll-spy, reading progress bar, card spotlight sheen, and `file://`-safe email copy.
- `styles/tokens.css` — Warm Obsidian dark theme (default) and Archival Paper light theme tokens with Amber-Gold accent (`#D99B52` / `#A6681E`).
- `styles/main.css` — Responsive grid layouts for `1440px` desktop down to `375px` mobile.
- `styles/animations.css` — Unified easing curve, 2px top scroll progress bar, desktop card sheen, scroll-reveal states, and `prefers-reduced-motion` support.

## Key Features
- **Personal Introduction First:** Name, role, bio, live IST clock, and interests presented immediately above the fold.
- **Dark / Light Theme Toggle:** Saved safely in `localStorage`.
- **Interactive Project Breakdown:** Category filter (`All`, `Hackathon & Physics`, `Python Utilities`), inline SVG/code previews, and native `<dialog>` breakdown modal.
- **Responsive Mobile Navigation & Scroll-Spy:** Updates `aria-expanded`, closes on link click / `Escape`, and tracks `#contact` cleanly at the bottom of the page.
- **Offline-Safe Copy Email:** Copies `divyanshukumarp1@gmail.com` with Clipboard API and a `textarea` fallback for `file://`.

## Viewing Locally
Double-click `index.html` to open directly in any modern browser (`file://`), or serve locally with:
```bash
python -m http.server 8000
```

## Deploying on GitHub Pages
1. Push the contents of `Task 2 - Personal Portfolio Website/` (`index.html`, `README.md`, `data/`, `scripts/`, `styles/`) to the root of a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
