---
type: project
created: 2026-05-25
updated: 2026-12-14
---

# Project Conventions

## Multi-Website Workspace Architecture (Cold Prospect)
- Each top-level folder in the workspace root (excluding hidden/system folders like `.agents` and `.git`) represents **one independent website**.
- Website folders must use lowercase `kebab-case` names (e.g., `clinica-aurora`, `cafe-montanha`).
- Never place website source files (`index.html`, `css/`, `js/`, `assets/`, `DESIGN.md`) directly in the workspace root.

## Target Website Resolution (Mandatory Before Any Action)
- Every chat request must first identify whether it targets an **existing `<site-slug>/`** or creates a **new `<site-slug>/`**.
- If a request is ambiguous or omits the target website, list existing website folders and ask the user before acting.
- Keep edits, design tokens, audits, and previews strictly isolated to the confirmed `<site-slug>/`.

## Standard Modular Website Structure
```plaintext
<site-slug>/
├── index.html
├── DESIGN.md
├── css/
│   ├── tokens.css
│   └── styles.css
├── js/
│   ├── main.js
│   └── modules/
└── assets/
    ├── images/
    ├── icons/
    └── fonts/
```
- Additional pages for multi-page sites may live at `<site-slug>/<page>.html` or `<site-slug>/pages/<page>.html`.
- Always use relative paths (`./css/...`, `./js/...`, `./assets/...`) so every folder is portable and deploy-ready.
