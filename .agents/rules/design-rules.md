---
name: design-rules
version: 1.1.0
priority: P0
trigger: glob
globs: "**/*.{html,css,scss,js,tsx,jsx,vue,svelte},**/css/**,**/js/**,**/components/**,**/app/**/page.tsx"
---

# Design Rules (TIER 2) - AG Kit

> Loaded when touching UI files. Design rules live in the specialist agents, NOT here.

## 🛑 GATE: `<site-slug>/DESIGN.md` before any UI code (MANDATORY)

Before writing or editing UI (HTML pages, CSS tokens/styles, JS UI interactions), a **`DESIGN.md` must exist inside the target website's folder (`<site-slug>/DESIGN.md`)**.

1. **Resolve `<site-slug>/`** first (per `workspace-sites.md`). Never create a shared `DESIGN.md` in the workspace root.
2. **Check** for `<site-slug>/DESIGN.md`.
3. **If missing:** infer the design direction from the brief, then **create `<site-slug>/DESIGN.md` first** (tokens + rationale) following the `design-spec` skill. Do not write HTML/CSS/JS UI code until it exists.
4. **If present:** READ `<site-slug>/DESIGN.md` and build strictly against its tokens. Map YAML tokens to `<site-slug>/css/tokens.css` (`:root` CSS custom properties) and consume them in `<site-slug>/css/styles.css`.
5. **Keep it in sync** when the visual language changes — it is the single source of truth for that specific website.

> Exception: none for new websites or new UI sections. A genuinely trivial tweak to an existing website (one button color, a spacing nudge) may proceed if `<site-slug>/DESIGN.md` already governs that website. Net-new UI always requires the gate.

| Need | Read |
| ---- | ---- |
| DESIGN.md format / tokens | `.agents/skills/design-spec/SKILL.md` |

---

| Task         | Read                            |
| ------------ | ------------------------------- |
| Web UI/UX    | `.agents/agent/frontend-specialist.md` |
| Mobile UI/UX | `.agents/agent/mobile-developer.md`    |

**These agents contain:**

- Purple Ban (no purple by default — brand/brief override allowed)
- Template Ban (no standard layouts)
- Anti-cliché rules
- Deep Design Thinking protocol

> 🔴 **For design work:** Open and READ the agent file. Rules are there.

---
