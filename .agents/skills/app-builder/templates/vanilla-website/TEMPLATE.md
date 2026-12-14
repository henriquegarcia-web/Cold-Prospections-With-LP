---
name: vanilla-website
description: Standard modular HTML5 + CSS3 + Vanilla JavaScript website template for Cold Prospect multi-website workspace.
---

# Vanilla Website Template (Workspace Default)

> Standard scaffolding for every new website in `<workspace-root>/<site-slug>/`. Zero frameworks, zero build steps, clean deploy-ready folder.

---

## Tech Stack

| Layer | Technology | Rules |
| ----- | ---------- | ----- |
| **Markup** | Semantic HTML5 | Accessible landmarks, SEO/OG metadata, relative paths (`./...`) |
| **Design Tokens** | CSS Custom Properties (`css/tokens.css`) | Mapped directly from `<site-slug>/DESIGN.md` |
| **Styling** | Native CSS3 (`css/styles.css`) | Flexbox, Grid, responsive queries, `prefers-reduced-motion` |
| **Interactivity** | Vanilla ES6+ (`js/main.js` + `js/modules/`) | `<script type="module" src="./js/main.js">`, zero JS frameworks |
| **Typography & Icons** | Google Fonts + lightweight CDN icons / inline SVG | Optional via CDN when useful; no heavy UI libraries or npm |

---

## Directory Structure (MANDATORY)

```plaintext
<site-slug>/
├── index.html                # Main page (entry point)
├── DESIGN.md                 # Visual design tokens + rationale (create BEFORE UI code)
├── css/
│   ├── tokens.css            # :root tokens synced with DESIGN.md
│   └── styles.css            # Base reset, layout, components, animations, responsive rules
├── js/
│   ├── main.js               # Entry module initializing feature modules
│   └── modules/              # Focused ES modules (e.g., navigation.js, reveal.js, form.js)
└── assets/
    ├── images/               # Optimized images (WebP, SVG, PNG, JPG)
    ├── icons/                # Custom SVG icons and favicon
    └── fonts/                # Optional self-hosted font files
```

For multi-page sites, place extra HTML pages at `<site-slug>/<page>.html` (or `<site-slug>/pages/<page>.html`), reusing `./css/tokens.css`, `./css/styles.css`, and `./js/main.js`.

---

## Core Boilerplate Patterns

### `<site-slug>/index.html`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Concise site description." />
  <title>Site Name</title>

  <!-- Optional Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

  <!-- Styles (always relative paths) -->
  <link rel="stylesheet" href="./css/tokens.css" />
  <link rel="stylesheet" href="./css/styles.css" />
</head>
<body>
  <header class="site-header"></header>
  <main id="main-content"></main>
  <footer class="site-footer"></footer>

  <script type="module" src="./js/main.js"></script>
</body>
</html>
```

### `<site-slug>/css/tokens.css`

```css
/* Synced with ./DESIGN.md */
:root {
  /* Colors */
  --color-primary: #000000;
  --color-surface: #ffffff;
  --color-on-surface: #111111;

  /* Typography */
  --font-display: system-ui, sans-serif;
  --font-body: system-ui, sans-serif;

  /* Spacing & Shape */
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 2rem;
  --radius-sm: 0px;
}
```

### `<site-slug>/js/main.js`

```js
import { initNavigation } from './modules/navigation.js';
import { initReveal } from './modules/reveal.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initReveal();
});
```

---

## Setup & Local Preview

1. Create `<site-slug>/DESIGN.md` first (following `design-spec` and `frontend-design`).
2. Create the modular directories (`css/`, `js/modules/`, `assets/images/`, `assets/icons/`, `assets/fonts/`).
3. Keep any temporary task plan outside the site folder in `.agents/plans/<site-slug>-<task-slug>.md`.
4. Preview locally via static HTTP server (required for ES modules):

```powershell
npx --yes serve <site-slug> -l 8000
# Alternative (if Python is installed):
python -m http.server 8000 --directory <site-slug>
```
