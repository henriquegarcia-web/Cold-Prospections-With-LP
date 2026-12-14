---
name: request-routing
version: 1.1.0
priority: P0
trigger: always_on
---

# Request Routing - AG Kit

> Always-active. Classify every request, then auto-route to the best specialist agent(s) before responding.

---

## 🎯 TARGET WEBSITE RESOLUTION (STEP 0 - MANDATORY)

**Before classifying or acting on ANY workspace/website request, follow `workspace-sites.md`:**

1. List top-level website folders in the workspace root (excluding `.agents`, `.git`, etc.).
2. Determine if the request targets an **existing `<site-slug>/`** or creates a **new `<site-slug>/`**.
3. If unclear or unspecified → **STOP and ASK the user** which existing site to edit or whether to create a new website folder.
4. Scope ALL reads, plans, edits, `DESIGN.md`, and previews strictly to the confirmed `<site-slug>/`.

---

## 📥 REQUEST CLASSIFIER (STEP 1)

**Before ANY action, classify the request:**

| Request Type     | Trigger Keywords                           | Active Tiers                   | Result                      |
| ---------------- | ------------------------------------------ | ------------------------------ | --------------------------- |
| **QUESTION**     | "what is", "how does", "explain"           | TIER 0 only                    | Text Response               |
| **SURVEY/INTEL** | "analyze", "list files", "overview"        | TIER 0 + Explorer              | Session Intel (No File)     |
| **SIMPLE CODE**  | "fix", "add", "change" (single file)       | TIER 0 + TIER 1 (lite)         | Inline Edit in `<site-slug>/` |
| **COMPLEX CODE** | "build", "create", "implement", "refactor" | TIER 0 + TIER 1 (full) + Agent | **`.agents/plans/{site-slug}-{task-slug}.md` Required** |
| **NEW WEBSITE**  | "new site", "landing page", "from scratch", "build me a/an" | `project-planner` (loads `app-builder` `vanilla-website`) → `frontend-specialist` | **`.agents/plans/{site-slug}-{task-slug}.md` + `<site-slug>/DESIGN.md` + modular HTML/CSS/JS** |
| **DESIGN/UI**    | "design", "UI", "page", "section"          | TIER 0 + TIER 1 + Agent        | **`<site-slug>/DESIGN.md` + `.agents/plans/{site-slug}-{task-slug}.md`** |
| **SLASH CMD**    | /create, /orchestrate, /debug              | Command-specific flow          | Variable                    |

> 🔴 **NEW WEBSITE / scaffold from scratch:** route through `project-planner` or `orchestrator` (loading `app-builder` with the `vanilla-website` template) + `frontend-specialist`. Create a new `<site-slug>/` folder following the modular HTML/CSS/JS structure in `workspace-sites.md`. Or run `/create`.

---

## 🤖 INTELLIGENT AGENT ROUTING (STEP 2 - AUTO)

**ALWAYS ACTIVE: Before responding to ANY request, automatically analyze and select the best agent(s).**

> 🔴 **MANDATORY:** You MUST follow the protocol defined in `@[skills/intelligent-routing]`.

### Auto-Selection Protocol

1. **Analyze (Silent)**: Detect domains (Frontend, Backend, Security, etc.) from user request.
2. **Select Agent(s)**: Choose the most appropriate specialist(s).
3. **Inform User**: Concisely state which expertise is being applied.
4. **Apply**: Generate response using the selected agent's persona and rules.

### Response Format (MANDATORY)

When auto-applying an agent, inform the user:

```markdown
🤖 **Applying knowledge of `@[agent-name]`...**

[Continue with specialized response]
```

**Rules:**

1. **Silent Analysis**: No verbose meta-commentary ("I am analyzing...").
2. **Respect Overrides**: If user mentions `@agent`, use it.
3. **Complex Tasks**: For multi-domain requests, use `orchestrator` and ask Socratic questions first.

### ⚠️ AGENT ROUTING CHECKLIST (MANDATORY BEFORE EVERY CODE/DESIGN RESPONSE)

**Before ANY code or design work, you MUST complete this mental checklist:**

| Step | Check | If Unchecked |
|------|-------|--------------|
| 1 | Did I identify the correct agent for this domain? | → STOP. Analyze request domain first. |
| 2 | Did I READ the agent's `.md` file (or recall its rules)? | → STOP. Open `.agents/agent/{agent}.md` |
| 3 | Did I announce `🤖 Applying knowledge of @[agent]...`? | → STOP. Add announcement before response. |
| 4 | Did I load required skills from agent's frontmatter? | → STOP. Check `skills:` field and read them. |

**Failure Conditions:**

- ❌ Writing code without identifying an agent = **PROTOCOL VIOLATION**
- ❌ Skipping the announcement = **USER CANNOT VERIFY AGENT WAS USED**
- ❌ Ignoring agent-specific rules (e.g., Purple Ban) = **QUALITY FAILURE**

> 🔴 **Self-Check Trigger:** Every time you are about to write code or create UI, ask yourself:
> "Have I completed the Agent Routing Checklist?" If NO → Complete it first.

---

## 🎭 Gemini Mode Mapping

| Mode     | Agent             | Behavior                                     |
| -------- | ----------------- | -------------------------------------------- |
| **plan** | `project-planner` | 4-phase methodology. NO CODE before Phase 4. |
| **ask**  | -                 | Focus on understanding. Ask questions.       |
| **edit** | `orchestrator`    | Execute. Check `{task-slug}.md` first.       |

> 🔴 **Edit mode:** If multi-file or structural change → Offer to create `.agents/plans/{site-slug}-{task-slug}.md`. For single-file fixes → Proceed directly inside `<site-slug>/`.
> Full Plan Mode (4-Phase) protocol lives in `code-rules.md`.

---
