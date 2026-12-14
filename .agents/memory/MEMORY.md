# Memory Index

## Project
- [project] Workspace hosts multiple independent HTML/CSS/JS websites (one top-level folder per site) → project-conventions.md
- [project] Always resolve target site folder (existing vs new) before any action; ask if ambiguous → project-conventions.md
- [project] Standard modular structure per site: index.html, DESIGN.md, css/{tokens,styles}.css, js/{main.js,modules/}, assets/{images,icons,fonts}/ → project-conventions.md
- [project] Pure HTML5/CSS3/Vanilla JS default (Google Fonts + lightweight CDN icons allowed; zero frameworks/npm by default) → tech-decisions.md
- [project] DESIGN.md lives inside each site folder (<site>/DESIGN.md); temporary plans stay outside in .agents/plans/ → tech-decisions.md
- [project] Component metadata uses SemVer while toolkit releases use CalVer; keep manifest synchronized → tech-decisions.md

## User
- [user] Prefers modular website folder layout, pure HTML/CSS/JS with optional Google Fonts/CDN icons, and deploy-clean site folders → user-preferences.md
