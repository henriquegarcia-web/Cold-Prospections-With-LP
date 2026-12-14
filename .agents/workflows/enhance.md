---
name: enhance
description: Add or update features in existing application. Used for iterative development.
version: 1.1.0
requires_agents: code-archaeologist
requires_skills: simplify-code, clean-code, verify-changes
artifact_outputs: change-plan, changed-files, verification-report
---

# /enhance - Update Application

$ARGUMENTS

---

## Task

This command adds features or makes updates to an **existing website** inside `<workspace-root>/<site-slug>/` following `.agents/rules/workspace-sites.md`.

### Steps:

1. **Resolve Target Website & Understand Current State**
   - List existing top-level website folders (excluding `.agents`, `.git`).
   - Identify which `<site-slug>/` the request refers to. If ambiguous or omitted, **STOP and ASK the user** which site to update (or if they want to create a new one).
   - Read `<site-slug>/DESIGN.md`, `<site-slug>/index.html`, `<site-slug>/css/tokens.css`, `<site-slug>/css/styles.css`, and `<site-slug>/js/`.
   - Preserve the modular HTML/CSS/JS structure and never touch files in other website folders.

2. **Plan Changes**
   - Determine what will be added/changed inside `<site-slug>/`.
   - Detect affected HTML pages, CSS tokens/styles, and JS modules.
   - For major changes, write the plan to `.agents/plans/<site-slug>-<task-slug>.md` (never inside `<site-slug>/`).

3. **Present Plan to User** (for major changes)
   ```
   "Para atualizar <site-slug>/:
   - Novos arquivos: <site-slug>/js/modules/modal.js
   - Atualizações: <site-slug>/index.html, <site-slug>/css/styles.css, <site-slug>/DESIGN.md
   - Escopo: moderado (restrito à pasta <site-slug>/)

   Posso começar?"
   ```

4. **Apply**
   - Call relevant agents (`frontend-specialist` for UI/CSS/JS).
   - Keep `<site-slug>/DESIGN.md` and `<site-slug>/css/tokens.css` synchronized if visual tokens change.
   - Verify strictly inside `<site-slug>/`.

5. **Update Preview**
   - Serve `<site-slug>/` via `npx --yes serve <site-slug> -l 8000` (or `python -m http.server 8000 --directory <site-slug>`) and verify changes.

---

## Usage Examples

```
/enhance add dark mode
/enhance build admin panel
/enhance integrate payment system
/enhance add search feature
/enhance edit profile page
/enhance make responsive
```

---

## Caution

- Get approval for major changes
- Warn on conflicting requests (e.g., "use Firebase" when project uses PostgreSQL)
- Commit each change with git
