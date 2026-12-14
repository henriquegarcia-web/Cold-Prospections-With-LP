---
name: create
description: Create new application command. Triggers App Builder skill and starts interactive dialogue with user.
version: 1.1.0
requires_agents: orchestrator, project-planner
requires_skills: app-builder, design-spec, verify-changes
artifact_outputs: implementation-plan, changed-files, verification-report
---

# /create - Create Application

$ARGUMENTS

---

## Task

This command starts a new website creation process inside `<workspace-root>/<site-slug>/` following `.agents/rules/workspace-sites.md`.

### Steps:

1. **Target Website Resolution & Request Analysis**
   - List existing top-level website folders in the workspace root (excluding `.agents`, `.git`).
   - Confirm the new `<site-slug>` (lowercase `kebab-case`) and verify it does not collide with an existing website folder (if it does, ask whether to enhance the existing site or pick a new name).
   - If information is missing, use the `brainstorming` skill to ask clarifying questions.

2. **Project Planning**
   - Use `project-planner` agent for task breakdown.
   - Default tech stack: **Pure HTML5 + CSS3 + Vanilla JS (ES6+)** using the `vanilla-website` template (only Google Fonts + lightweight CDN icons allowed; zero frameworks/npm unless explicitly requested).
   - Plan modular structure: `<site-slug>/index.html`, `<site-slug>/DESIGN.md`, `<site-slug>/css/{tokens.css,styles.css}`, `<site-slug>/js/{main.js,modules/}`, `<site-slug>/assets/{images,icons,fonts}/`.
   - Save the plan outside the website folder at `.agents/plans/<site-slug>-<task-slug>.md`.

3. **Design Source-of-Truth (MANDATORY before UI)**
   - Create `<site-slug>/DESIGN.md` BEFORE writing any HTML/CSS/JS UI code — follow the `design-spec` skill (read `collection.md` for real-world references first).

4. **Website Building (After Approval)**
   - Scaffold `<site-slug>/` with the `app-builder` (`vanilla-website`) template.
   - Coordinate `frontend-specialist` to map `<site-slug>/DESIGN.md` tokens into `<site-slug>/css/tokens.css`, style `<site-slug>/css/styles.css`, author semantic HTML, and modularize JS in `<site-slug>/js/modules/`.

5. **Preview & Verification**
   - Serve `<site-slug>/` via static HTTP server (`npx --yes serve <site-slug> -l 8000` or `python -m http.server 8000 --directory <site-slug>`) and verify layout, responsiveness, accessibility, and console cleanliness.
   - Present URL and summary to user.

---

## Usage Examples

```
/create blog site
/create e-commerce app with product listing and cart
/create todo app
/create Instagram clone
/create crm system with customer management
```

---

## Before Starting

If request is unclear, ask these questions:
- What type of application?
- What are the basic features?
- Who will use it?

Use defaults, add details later.
