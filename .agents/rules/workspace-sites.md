---
name: workspace-sites
version: 1.0.0
priority: P0
trigger: always_on
---

# Workspace Multi-Website Rules - Cold Prospect

> Always-active workspace architecture rules. Every top-level project folder is an independent HTML/CSS/JS website.

---

## 🗂️ Multi-Website Workspace Architecture

This workspace hosts **multiple independent websites** side by side:

```plaintext
<workspace-root>/
├── .agents/                  # Agent instructions, rules, skills, workflows, plans
├── <site-a>/                 # Independent website A
├── <site-b>/                 # Independent website B
└── <site-c>/                 # Independent website C
```

- **One folder = One website.** Every top-level folder (excluding hidden/system folders like `.agents`, `.git`, `.vscode`) is a self-contained website project.
- **Root cleanliness (MANDATORY):** NEVER place website source files (`index.html`, `css/`, `js/`, `assets/`, `DESIGN.md`) directly in the workspace root.
- **Folder naming:** Use lowercase `kebab-case` (e.g., `clinica-aurora`, `cafe-montanha`, `studio-verve`).

---

## 🎯 STEP 0: Target Website Resolution (MANDATORY BEFORE ANY ACTION)

Before reading code, planning, creating, editing, or previewing, **ALWAYS resolve which website folder the chat request targets**:

1. **Inspect existing websites** in the workspace root (list non-hidden top-level directories).
2. **Classify target intent:**
   - **Existing website explicitly referenced** (matches an existing folder) → Operate **strictly inside `<site-slug>/`**. Read `<site-slug>/DESIGN.md` and its existing files before making changes.
   - **New website explicitly requested** (or requested brand/site has no folder yet) → Create a new folder `<site-slug>/` following the **Standard Modular Website Structure** below.
   - **Ambiguous target** (user did not specify which site, or multiple sites exist and it is unclear whether to edit an existing one or create a new one) → **STOP and ASK the user.** List the existing website folders and ask whether to work on one of them or create a new website. NEVER guess.
3. **Cross-site isolation (STRICT):**
   - NEVER edit, delete, or overwrite files in any website folder other than the confirmed target `<site-slug>/`.
   - Scope all audits, checks, and local previews strictly to `<site-slug>/`.

---

## 🧱 Default Tech Stack (Pure HTML / CSS / JS)

All websites in this workspace MUST use **vanilla web technologies** by default:

- **HTML5**: Semantic markup, accessible landmarks, valid meta tags, relative asset paths.
- **CSS3**: Modern native CSS (`:root` custom properties, Flexbox, Grid, `@layer` if helpful, responsive media/container queries, `prefers-reduced-motion`).
- **Vanilla JavaScript (ES6+)**: Clean modular JS (`<script type="module" src="./js/main.js">`).

### External Resources & Restrictions

| Category | Policy |
| -------- | ------ |
| **JS/CSS Frameworks** (React, Next.js, Vue, Svelte, Tailwind, Bootstrap) | ❌ **FORBIDDEN by default** — only allowed if the user explicitly requests it for a specific site |
| **Build steps / Package managers** (`package.json`, Vite, Webpack, npm, TypeScript) | ❌ **FORBIDDEN by default** — sites must run directly as static files |
| **Google Fonts** | ✅ **Allowed** via CDN `<link>` (or self-hosted in `assets/fonts/`) |
| **Lightweight Icon Libraries** (e.g., Lucide, Phosphor, or inline SVGs) | ✅ **Allowed** via CDN or inline SVG when helpful |

---

## 📁 Standard Modular Website Structure (MANDATORY)

Every **new website** MUST be created with this modular structure, and edits to **existing websites** MUST preserve and respect it:

```plaintext
<site-slug>/
├── index.html                # Main entry page (relative paths: ./css/..., ./js/..., ./assets/...)
├── DESIGN.md                 # Single source of truth for THIS site's visual tokens & rationale
├── css/
│   ├── tokens.css            # CSS custom properties (:root) mapped directly from DESIGN.md
│   └── styles.css            # Base reset, layout, components, animations, responsive styles
├── js/
│   ├── main.js               # Main entry point importing feature modules
│   └── modules/              # Modular JS features (e.g., navigation.js, reveal.js, form.js)
└── assets/
    ├── images/               # Optimized images (WebP/PNG/JPG/SVG)
    ├── icons/                # Custom SVG icons and favicon
    └── fonts/                # Local font files (optional)
```

### Structure Rules

1. **Multi-page sites:** Additional HTML pages may live at `<site-slug>/<page>.html` (or `<site-slug>/pages/<page>.html`), sharing `./css/` and `./js/`.
2. **Relative paths only:** Always use relative paths (`./css/tokens.css`, `./js/main.js`, `./assets/images/...`) so the folder works both locally and on any static host or subpath.
3. **Token synchronization:** `<site-slug>/DESIGN.md` defines the design tokens; `<site-slug>/css/tokens.css` implements them as `:root` CSS custom properties; `<site-slug>/css/styles.css` consumes those variables.
4. **Module organization:** Keep `js/main.js` focused on initialization/wiring and put distinct UI behaviors (menu, scroll reveals, sliders, form validation, modals) into focused files under `js/modules/`.

---

## 📄 Location of `DESIGN.md` and Task Plans

| Artifact | Location | Purpose |
| -------- | -------- | ------- |
| **Design Spec** | `<site-slug>/DESIGN.md` | Mandatory before writing UI for that site; travels with the site as its visual source of truth |
| **Task Plans** | `.agents/plans/<site-slug>-<task-slug>.md` (or in chat for small edits) | Kept **outside** website folders so every `<site-slug>/` remains clean and deploy-ready |

> 🔴 NEVER drop temporary `{task-slug}.md` plan files into `<site-slug>/` or the workspace root.

---

## 🌐 Local Preview

To preview a specific website locally, serve its folder directly with a static HTTP server (required for ES modules `type="module"` to load cleanly):

```powershell
npx --yes serve <site-slug> -l 8000
# Alternative (if Python is installed):
python -m http.server 8000 --directory <site-slug>
```

---
