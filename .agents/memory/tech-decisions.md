---
type: project
created: 2026-07-18
updated: 2026-12-14
---

# Technical Decisions

## Website Stack & Asset Policy
- Default stack for every website: **pure HTML5, CSS3, and Vanilla JavaScript (ES6+ modules)**.
- No JS/CSS frameworks (React, Next.js, Vue, Svelte, Tailwind, Bootstrap) and no build tools / `npm` / `package.json` unless explicitly requested by the user for a specific website.
- External CDN usage is restricted to **Google Fonts** and **lightweight icon libraries** (e.g., Lucide, Phosphor, or inline SVGs) when helpful.

## Artifacts & Deploy Cleanliness
- Each website owns its own visual specification at `<site-slug>/DESIGN.md`, mapped to `<site-slug>/css/tokens.css` (`:root` custom properties).
- Temporary task plans are stored outside website folders at `.agents/plans/<site-slug>-<task-slug>.md` (or kept in chat for small changes) so every `<site-slug>/` remains clean and ready for direct static deployment.
- Local preview uses a static HTTP server scoped to the target folder (`npx --yes serve <site-slug> -l 8000` or `python -m http.server 8000 --directory <site-slug>`).

## AG Kit Registry Maintenance
- Component metadata uses SemVer while the toolkit release keeps CalVer.
- `manifest.json`, `manifest.lock.json`, and `DEPENDENCY_GRAPH.md` must remain synchronized with component frontmatter (`generate_manifest.py`, `dependency_graph.py`, `validate_kit.py`).
