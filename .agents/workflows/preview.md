---
name: preview
description: Preview server start, stop, and status check. Local development server management.
version: 1.1.0
requires_agents: frontend-specialist
requires_skills: verify-changes
artifact_outputs: preview-status, runtime-findings
---

# /preview - Preview Management

$ARGUMENTS

---

## Task

Manage preview server: start, stop, status check.

### Commands

```
/preview           - Show current status
/preview start     - Start server
/preview stop      - Stop server
/preview restart   - Restart
/preview check     - Health check
```

---

## Usage Examples

### Start Server
```
/preview start

Response:
🚀 Starting preview...
   Port: 3000
   Type: Next.js

✅ Preview ready!
   URL: http://localhost:3000
```

### Status Check
```
/preview

Response:
=== Preview Status ===

🌐 URL: http://localhost:3000
📁 Project: C:/projects/my-app
🏷️ Type: nextjs
💚 Health: OK
```

### Port Conflict
```
/preview start

Response:
⚠️ Port 3000 is in use.

Options:
1. Start on port 3001
2. Close app on 3000
3. Specify different port

Which one? (default: 1)
```

---

## Technical

### Static HTML/CSS/JS Websites (Workspace Default)

Resolve `<site-slug>/` first (per `workspace-sites.md`), then serve that folder directly so ES modules (`type="module"`) and relative assets load cleanly:

```powershell
npx --yes serve <site-slug> -l 8000
# Alternative (if Python is installed):
python -m http.server 8000 --directory <site-slug>
```

### Node.js Projects (Only When Explicitly Used)

Auto preview uses `auto_preview.py` script:

```bash
python .agents/scripts/auto_preview.py start [port]
python .agents/scripts/auto_preview.py stop
python .agents/scripts/auto_preview.py status
```

