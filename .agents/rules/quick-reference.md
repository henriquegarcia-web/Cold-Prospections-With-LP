---
name: quick-reference
version: 1.1.0
priority: P2
trigger: model_decision
description: Apply when you need a fast lookup of which agents, skills, or validation scripts exist — for routing decisions or recalling the master/key components of the kit.
---

# Quick Reference - AG Kit

> A fast index of the most-used agents, skills, and scripts.

## Workspace Architecture (`workspace-sites.md`)

- **Multi-site root**: Each top-level `<site-slug>/` folder is an independent **HTML5 / CSS3 / Vanilla JS** website (no frameworks/npm by default; Google Fonts + lightweight CDN icons allowed).
- **Standard modular layout**: `index.html`, `DESIGN.md`, `css/{tokens.css,styles.css}`, `js/{main.js,modules/}`, `assets/{images,icons,fonts}/`.
- **Plans**: Stored in `.agents/plans/{site-slug}-{task-slug}.md` (never inside `<site-slug>/`).
- **Always resolve target `<site-slug>/` first** — ask if ambiguous.

## Agents & Skills

- **Masters**: `orchestrator`, `project-planner`, `security-auditor` (Cyber/Audit), `backend-specialist` (API/DB), `frontend-specialist` (UI/UX), `mobile-developer`, `debugger`, `game-developer`
- **Key Skills**: `clean-code`, `brainstorming`, `app-builder`, `frontend-design`, `mobile-design`, `plan-writing`, `behavioral-modes`

## Key Scripts

- **Verify**: `.agents/scripts/verify_all.py`, `.agents/scripts/checklist.py`
- **Scanners**: `security_scan.py`
- **Audits**: `ux_audit.py`, `mobile_audit.py`, `lighthouse_audit.py`, `seo_checker.py`
- **Test**: `playwright_runner.py`, `test_runner.py`

---
