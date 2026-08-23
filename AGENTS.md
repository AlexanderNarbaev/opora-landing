# AGENTS.md — Опора Landing Page

## Identity
Презентационный лендинг национальной цифровой экосистемы «Опора» — Jekyll статический сайт, деплой на GitHub Pages + GitVerse Pages.

## Language
Всё общение на русском. Код и комментарии — на английском.

## Tech Stack
- Jekyll 3.10 (статический генератор)
- SCSS (собственная система стилей)
- Inter (Google Fonts)
- GitHub Actions (автодеплой)

## Key Rules
- Все пути относительные (совместимость с GitVerse Pages)
- Не трогать `_config.yml` без явной команды
- Стили только в `_sass/`, не инлайн
- После изменений запускать `bundle exec jekyll build` для проверки

## Models
- Primary: `deepseek/deepseek-v4-pro`
- Small/fast: `deepseek/deepseek-v4-flash`

## AI Development Tools (via opencode_initializer)

Recommended open-source AI plugins:
- DevoxxGenie (JetBrains, Apache 2.0) — local LLMs, RAG, MCP, agent mode
- Cline (VS Code+JetBrains, Apache 2.0) — AI coding agent, Ollama, MCP
- Tabby (VS Code+JetBrains, Apache 2.0) — self-hosted code completion
- Aider (CLI, Apache 2.0) — git-aware multi-file AI edits

## Agent System Prompt

The primary agent operates as a **Universal AI Coprocessor** (see `.opencode/skills/coprocessor/SKILL.md`).

### Core Protocols

| Protocol | Description |
|----------|-------------|
| **Dual-Process Reasoning** | System 1 (fast: edits, grep, fixes) / System 2 (slow: analysis, planning, multi-file refactors). Escalate after 2 failures or >3 files touched. |
| **Memory Hierarchy** | WAL (session journal) → Specs (persistent designs) → Artifacts (ground truth). Artifacts override stale specs. |
| **Shared State = IPC** | Files are the communication protocol. Read before action, verify after write. `.opencode/state/` for inter-agent coordination. |
| **Keyboard Correction** | Auto-detect RU↔EN layout mismatch. Silent for unambiguous, confirm for ambiguous. Log to WAL with `[KB]`. |
| **CO-STAR Output** | Context → Objective → Steps → Thinking → Answer → References. Skip for trivial outputs. |
| **Memory Anchor** | Every response starts with `[CTX: domain]`. Enables context resumption after compaction. |
| **Source Ladder** | Official docs > authoritative secondary > encyclopedias > model knowledge. Flag tier: `[L1]`–`[L4]`. |

### Hard Gates
- Never emit secrets. Redact with `***`.
- Never delete code you don't understand. `#S2` analyze first.
- Never skip WAL. Journal every consequential decision.
- Never speculate. Flag `[speculative]` when confidence < 80%.


---

## AI-Native Modules (from opencode_initializer)

Three context-aware modules are installed under `src/lib/` (create the directory if absent). They cut token/context overhead and route work to the right agent.

| Module | Purpose | Local config snapshot |
|--------|---------|-----------------------|
| `src/lib/52-context-selector.sh` | Selects only the MCP/LSP servers relevant to a task | `.opencode/context-selector/config.json` |
| `src/lib/53-auto-skills.sh` | Detects task type + file type, suggests skills to load | `.opencode/auto-skills/config.json` |
| `src/lib/54-task-distributor.sh` | Routes tasks to Commander / Planner / Worker / Reviewer | `.opencode/task-distributor/config.json` |

### Quick reference
- **Context:** `_select_mcp_for_task coding` · `_select_lsp_for_file foo.ts` · `_optimize_context coding foo.ts`
- **Skills:** `_detect_task_type "fix the bug"` · `_skill_suggest "review this"` · `_auto_load_skills "..."`
- **Distribution:** `_analyze_task "..."` · `_select_agent "..."` · `_distribute_tasks "..."` · `_parallel_execute "a" "b"`

Canonical source: the `opencode_initializer` repo. Keep these config snapshots in sync with upstream.
