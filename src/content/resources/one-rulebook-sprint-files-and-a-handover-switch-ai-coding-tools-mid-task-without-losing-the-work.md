---
title: 'One rulebook, sprint files and a handover: switch AI coding tools mid-task without losing the work'
description: Keep the rules in AGENTS.md and point CLAUDE.md and GEMINI.md at it, keep the plan in docs/sprints with a README map, and write a HANDOVER.md before you stop. When a usage limit hits, the next tool reads the files instead of asking you to re-explain the project.
date: 2026-12-16
keyword: RULEBOOK
tags:
  - ai
  - claude-code
  - workflow
  - agents
instagram: ''
youtube: ''
cover: /uploads/cover_if_rerecorded.jpg
prompts:
  - title: Step 1 · The rulebook (AGENTS.md at the repo root)
    text: |-
      # AGENTS.md

      Rules for every agent working on this repo.

      ## Commands
      - Install: npm ci
      - Dev: npm run dev
      - Test (fast): npm test -- --run
      - Typecheck + lint: npm run check
      Run typecheck and the relevant tests before calling a task done.

      ## Architecture
      - src/features/* — one folder per feature, no cross-feature imports except via src/shared
      - server state: TanStack Query, no Redux for server data
      - styling: CSS modules + tokens in src/styles/tokens.css, no inline styles

      ## Where the plan lives
      - docs/sprints/README.md is the map: every sprint, its goal and its status.
      - docs/sprints/sprint-NN-<slug>.md is one sprint, with a task table.
      - Never plan in the chat. If we agree something, it goes in the sprint file.

      ## When you finish a task
      1. Set that task's row to Done in its sprint file, with the date and the commit.
      2. Update that sprint's Status in docs/sprints/README.md.
      Both, every time. A task is not done until the map says so.

      ## Before you stop
      Write docs/HANDOVER.md (overwrite it) with:
      - Date, sprint and branch.
      - What changed in this session, with file paths.
      - The exact next task ID and what "done" means for it.
      - What to read first, in order.
      - Anything half-finished, and where it is.
  - title: Step 2 · The pointer files (CLAUDE.md, GEMINI.md)
    text: |-
      # CLAUDE.md — the whole file is one line
      @AGENTS.md

      # GEMINI.md — same, and Gemini CLI needs to be told to read it:
      # ~/.gemini/settings.json
      {
        "context": {
          "fileName": ["AGENTS.md", "GEMINI.md"]
        }
      }
  - title: Step 3 · The sprint map (docs/sprints/README.md)
    text: |-
      # Sprints

      Two-week sprints. Each sprint has one goal, and its file lists every task with a status.

      Last updated: <date>

      ## Status words

      | Status | Meaning |
      | --- | --- |
      | Done | Finished and checked |
      | In progress | Being worked on now |
      | To do | Planned for this sprint, not started |
      | Blocked | Can't start until something else is done (the note says what) |
      | Parked | Left for later on purpose |

      ## Map

      | Sprint | Dates | Goal | Status |
      | --- | --- | --- | --- |
      | [Sprint 1](sprint-01-<slug>.md) | 2–15 Dec | <goal> | Done |
      | [Sprint 2](sprint-02-<slug>.md) | 16–29 Dec | <goal> | In progress |
      | [Sprint 3](sprint-03-<slug>.md) | 30 Dec – 12 Jan | <goal> | To do |
  - title: Step 4 · One sprint file (docs/sprints/sprint-02-<slug>.md)
    text: |-
      # Sprint 2: <goal in five words>

      **Dates:** 16–29 December
      **Goal:** <one sentence a stranger could check>
      **Status:** In progress

      | ID | Task | Area | Status | Notes |
      | --- | --- | --- | --- | --- |
      | S2-01 | <task> | App | Done | <date, commit, one line on what was built> |
      | S2-02 | <task> | App | In progress | <where it got to> |
      | S2-03 | <task> | Backend | To do | |
      | S2-04 | <task> | Product | Blocked | waiting on S2-02 |

      ## Notes
      <anything a future session needs that doesn't fit the table: decisions, dead ends,
      things deliberately left out>
  - title: Step 5 · The handover (docs/HANDOVER.md)
    text: |-
      # Handover — 16 December 2026

      Read this file first, then AGENTS.md, then docs/sprints/sprint-04-<slug>.md.

      **Sprint:** 4 · Accounts, privacy and accessibility
      **Branch:** feature/s4-accounts

      ## Done this session
      - S4-04 Recordings are not kept by default (commit b2ec9d1) — src/features/record/*
      - S4-05 Export my data (commit d021eca) — src/features/profile/export.ts

      ## Next task
      S4-07 Accessibility pass: VoiceOver labels, larger text, 44pt touch targets.
      Done means: every screen read end to end with VoiceOver on, no unlabelled controls,
      layout holds at the largest text size.

      ## Half finished
      Crash reporting (S4-10) is wired in but no test error has been sent yet.
      Breadcrumb scrubbing is not written.

      ## Read first
      1. docs/sprints/sprint-04-<slug>.md — the task table
      2. src/features/profile/export.ts — the pattern the next task should follow
  - title: Step 6 · Starting the next tool
    text: |-
      # In Antigravity, Codex, Gemini CLI or a fresh Claude session:

      Read docs/HANDOVER.md, then AGENTS.md, then the sprint file it points at.
      Continue sprint 4 from the next task. Follow the rules in AGENTS.md,
      including updating both the task row and the sprint map when you finish.
files: []
links:
  - label: Antigravity CLI docs
    url: https://antigravity.google/docs/cli
  - label: Building effective agents
    url: https://www.anthropic.com/research/building-effective-agents
draft: false
---

\## The problem this solves

The limit arrives at nine in the evening. You open another tool, and it knows nothing: not the architecture, not the decisions you made two hours ago, not which task you were on. So you re-explain the project, badly, and the second tool's first hour is spent catching up to where the first one already was.

The fix is not a better tool. It's that nothing important should have been living inside the session in the first place.

Three things have to be in the repo: the rules, the plan, and the state of the work.

\## 1. One rulebook, and pointers

Most repos end up with \`CLAUDE.md\` and \`AGENTS.md\` as two near-identical files, 100 lines each, drifting apart from the week someone edited one of them.

Pick one file for the rules. \`AGENTS.md\` is the better choice because it's the one with the widest reach. Then make every other file a single line that points at it:

\`\`\`

\# CLAUDE.md

@AGENTS.md

\`\`\`

That's Claude Code's import syntax: the line pulls \`AGENTS.md\` in. Now there's one file to edit and nothing to keep in sync.

\*\*Support is uneven, and that's exactly why the pointer matters.\*\* As of December 2026: Codex reads \`AGENTS.md\` natively. Gemini CLI reads it only if you add it to \`context.fileName\` in settings. Reports differ on whether Claude Code picks it up on its own, which is why the one-line \`CLAUDE.md\` is the safe version rather than a trick. Whatever each tool looks for, it finds a file, and every file leads to the same rules.

\## 2. The plan lives in files

\`\`\`

docs/

└─ sprints/

   ├─ README.md          the map: every sprint and its status

   ├─ sprint-01-\<slug>.md

   ├─ sprint-02-\<slug>.md

   └─ sprint-03-\<slug>.md

\`\`\`

\`README.md\` is a table of sprints with a status each. Each sprint file is a table of tasks with an ID, the task, an area, a status and a notes column that carries the date and the commit.

The rule that keeps it honest is in \`AGENTS.md\`: \*\*a finished task updates two places\*\*, its own row and that sprint's status in the map. One of those alone always rots.

The IDs matter more than they look. \`S4-07\` is a thing you can point at from a commit message, a handover or a chat, in any tool, a month later.

\## 3. The handover

This is the piece that makes a switch cheap. One rule in \`AGENTS.md\`:

\> Before you stop, write \`docs/HANDOVER.md\`.

What it has to contain: where it got to, what's left, what to read first. The "read first" list is the part people skip and the part that does the work, because it tells the next tool which three files matter out of four hundred.

Then the next session is one line:

\`\`\`

Read docs/HANDOVER.md, then AGENTS.md, then the sprint file it points at.

Continue sprint 4 from the next task.

\`\`\`

\### The honest part

\*\*An agent does not know its own limit is coming.\*\* It can't reliably predict its cut-off, so don't build this on the idea that it will sense the end and write the handover by itself. You trigger it — at a natural stopping point, or when you see the usage warning. What the rule in \`AGENTS.md\` buys you is that when it does write one, it writes a good one, in the same shape every time.

\*\*The switch is not seamless, and saying so is the point.\*\* The next tool still works at its own quality. What changes is that you re-read a file instead of re-explaining a project.

\## What it costs, and what it's worth

Writing the handover costs a minute at the end of a session. The sprint tables cost a few seconds per finished task. Against that: the project survives a usage limit, a laptop restart, a week away, and your own memory.

And there's a side effect worth having even if you never switch tools. A repo whose plan is in files is a repo you can read. Six weeks later "what was I doing?" is a question the README answers.

\## Rules I follow

\- \*\*One file holds the rules.\*\* Everything else is a pointer. The moment there are two copies, they start to disagree.

\- \*\*Nothing important is agreed in the chat.\*\* If a decision matters, it lands in the sprint file or the notes before the session ends.

\- \*\*Handover overwrites, it doesn't accumulate.\*\* One \`HANDOVER.md\`, always current. Git keeps the history.

\- \*\*No secrets in any of these files.\*\* Sprint notes attract API keys, project refs and team IDs. They're in the repo and they go to every agent you run. Keep them in your secret store and refer to them by name.

\- \*\*Read the handover yourself before you hand it on.\*\* It's the one file the next tool trusts completely.
