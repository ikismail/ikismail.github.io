---
title: "Working with AI coding agents: a senior engineer's playbook"
description: 'How to brief Claude Code, Cursor or Copilot agents so they ship reviewable work: a project instructions file template, a task brief that sets scope and done criteria, and a review loop that catches confident mistakes.'
date: 2026-12-13
keyword: AGENT
tags:
  - ai
  - prompts
  - workflow
instagram: ''
youtube: ''
cover: ''
prompts:
  - title: Project instructions file (CLAUDE.md / AGENTS.md)
    text: |-
      # Project: <name>
      ## What this is
      <one paragraph: product, users, what matters most (e.g. correctness of medication data > speed)>

      ## Commands
      - Install: <npm ci>
      - Dev: <npm run dev>
      - Test (fast): <npm test -- --run>
      - Typecheck + lint: <npm run check>
      Always run typecheck and the relevant tests before saying a task is done.

      ## Architecture
      - <src/features/* — one folder per feature; no cross-feature imports except via src/shared>
      - <server state: TanStack Query; no Redux for server data>
      - <styling: CSS modules + tokens in src/styles/tokens.css; no inline styles>

      ## Conventions
      - <naming, file structure, error handling pattern, logging>
      - Match existing patterns in neighbouring files before inventing new ones.

      ## Never
      - Never edit generated files: <paths>
      - Never add a dependency without asking.
      - Never commit secrets, change CI config, or disable tests to make them pass.
  - title: Task brief
    text: |-
      Task: <one sentence outcome, e.g. "Users can export the filtered orders table to CSV">

      Context:
      - Relevant files: <paths>
      - Similar existing feature to copy patterns from: <path>
      - Ticket / acceptance criteria: <paste>

      Scope:
      - In: <list>
      - Out: <list — be explicit>

      Done means:
      - <acceptance criteria as checkable statements>
      - Tests added for: <behaviours>
      - Typecheck, lint and tests pass.

      Process:
      1. First, read the relevant files and reply with your plan (files to change, approach, risks). Wait for my OK.
      2. Implement in small commits.
      3. Finish with a summary: what changed, what you verified and how, what you did NOT do or couldn't verify.
  - title: Review the agent's work
    text: |-
      Review the diff you just produced as if a different engineer wrote it. Be adversarial.

      1. Does it do exactly what the task asked — nothing missing, nothing extra?
      2. List every assumption you made that isn't confirmed by the code or the task.
      3. Which edge cases are untested?
      4. Did you change any behaviour outside the stated scope (including formatting churn)?
      5. Is there an existing utility or pattern in the repo you duplicated instead of reused?
      Report findings only; don't fix anything yet.
files: []
links:
  - label: Claude Code — Best practices
    url: https://www.anthropic.com/engineering/claude-code-best-practices
  - label: AGENTS.md — open format for agent instructions
    url: https://agents.md/
draft: true
---

## How to use these

- **Plan first, then code.** Asking for a plan and approving it catches most wrong turns before any code is written.
- **"Out of scope" is the most useful line in a brief.** Agents love to tidy up nearby code. Say what not to touch.
- **Define done as something checkable.** "Tests pass and typecheck is clean" can be verified. "Looks good" can't.
- **Read every diff.** The agent is fast and confident, but you own the merge.
