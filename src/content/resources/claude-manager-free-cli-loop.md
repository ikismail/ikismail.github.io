---
title: 'Claude as the manager, a free CLI as the worker: the setup that cut my Claude Pro usage'
description: 'Step-by-step setup of the orchestrator–worker pattern: Claude Code writes the task and reviews the result, the free Antigravity CLI (agy) writes the code, and the two loop until the review passes. Includes the install commands, the permission rule and a ready-to-use /delegate command.'
date: 2026-12-15
keyword: LOOP
tags:
  - ai
  - claude-code
  - workflow
  - agents
instagram: https://www.instagram.com/reel/Dg-Dc_5RG-D/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==
youtube: https://youtube.com/shorts/V8rjW7JMyho?feature=share
cover: /uploads/cover.jpg
prompts:
  - title: Step 1 · Install the worker (Antigravity CLI)
    text: |-
      # macOS / Linux
      curl -fsSL https://antigravity.google/cli/install.sh | bash

      # check it installed
      agy --version

      # one-time Google sign-in (add --no-browser on a remote machine)
      agy login

      # quick headless test: should print a reply and exit
      agy -p "Reply with OK"
  - title: Step 2 · Let Claude Code run agy (.claude/settings.json)
    text: |-
      {
        "permissions": {
          "allow": [
            "Bash(agy:*)",
            "Bash(git diff:*)",
            "Bash(npm test:*)"
          ]
        }
      }
  - title: Step 3 · The /delegate command (.claude/commands/delegate.md)
    text: |-
      ---
      description: Hand a task to agy, review it, loop until it passes
      ---
      You are the tech lead for this task. Do not write the implementation yourself.

      Task: $ARGUMENTS

      1. Read only the files you need. Then write a short spec for the worker:
         - the goal in one sentence
         - the files to create or change
         - the rules and edge cases, one per line
         - what "done" means
         - this line: "Only edit files. Do not run shell commands."
      2. Hand it to the worker:
         agy -p "<spec>" --mode=accept-edits --sandbox
      3. When it returns, review the change yourself: run git diff, read it, run the tests.
      4. If anything is wrong, send back only the findings, as a numbered list with file and line:
         agy -c -p "<findings>" --mode=accept-edits --sandbox
      5. Repeat steps 3-4 until the review passes. Stop after 3 rounds and tell me what is still open.
      6. Finish with: what changed, what you checked, what you did not check.

      Keep your own messages short. Reading and reviewing is your job. Writing the code is agy's job.
  - title: Step 4 · Use it
    text: |-
      # inside Claude Code, in your project
      /delegate add a CSV export button to the orders table
  - title: Optional · Swap the worker for OpenCode or a local model
    text: |-
      # install OpenCode (macOS / Linux)
      curl -fsSL https://opencode.ai/install | bash

      # to keep code on your machine, point OpenCode at Ollama once
      # (sets up the ollama provider without starting a session)
      ollama launch opencode --config

      # then, in step 2 of /delegate, use this instead of agy
      opencode run "<spec>"
files: []
links:
  - label: 'Building effective agents (Anthropic): orchestrator-workers and evaluator-optimizer'
    url: https://www.anthropic.com/research/building-effective-agents
  - label: Antigravity CLI docs
    url: https://antigravity.google/docs/cli
  - label: Antigravity plans and limits
    url: https://antigravity.google/docs/plans
  - label: Claude usage limits (Anthropic support)
    url: https://support.claude.com/en/articles/11647753-understanding-usage-limits
  - label: Claude Code slash commands
    url: https://docs.claude.com/en/docs/claude-code/slash-commands
  - label: OpenCode CLI
    url: https://opencode.ai/docs/cli
  - label: Ollama + OpenCode
    url: https://docs.ollama.com/integrations/opencode
draft: false
---

## Why this saves usage

On a Claude Pro plan, the 5-hour session limit goes fastest when Claude is writing long code. In this setup Claude only does the thinking: it writes a short spec, reads the result, runs the tests and points at what's wrong. The free worker does the long writing.

On my account, a task that used to take 20–30% of a session now takes 6–7%. Your numbers will depend on the task and the model, but the split is the same: reading is a lot cheaper than writing.

There's a second win. The spec Claude writes for the worker is far more detailed than the one-line prompt most of us type, so the free model's output gets noticeably better.

## The pattern: orchestrator–worker

This setup has a name. It's the **orchestrator–worker pattern**: one model plans the work and hands it out, other models do it.

- **Claude is the orchestrator.** It reads the code, breaks the task down, writes the spec and decides when the work is done.
- **The free CLI is the worker.** `agy`, OpenCode or a local model on Ollama does the writing.

The review step is a second pattern on top, called **evaluator–optimizer**: one model produces the work, another checks it and sends back findings, and it repeats until the check passes. Here Claude is the evaluator and the worker is the optimizer.

Both names come from Anthropic's guide [Building effective agents](https://www.anthropic.com/research/building-effective-agents). More broadly, people call this kind of setup "agentic engineering". The part that saves usage is the split: the expensive model only plans and reviews, and the free one does the token-heavy writing.

## The loop

1. You give Claude the task with `/delegate`.
2. Claude reads the relevant files and writes a spec.
3. `agy` builds it.
4. Claude reviews the diff and runs the tests.
5. If there's a bug, Claude sends only the findings back to `agy` (`-c` keeps the worker's context), and the loop repeats.
6. It stops when the review passes, or after 3 rounds with a list of what's left.

## Rules I follow

- **Client code goes to a local model.** With OpenCode on Ollama, the code never leaves your machine. Free cloud tiers are fine for personal projects.
- **Run it on a branch.** The worker edits files directly. A branch makes every round easy to review and easy to throw away.
- **The worker edits, Claude runs.** In print mode (`-p`), `agy` can't stop to ask for permission. Anything that needs approval is skipped: the run carries on, exits normally and prints a notice on stderr saying what was blocked and how to allow it. Telling it "only edit files" in the spec, and letting Claude run the tests, keeps the loop clean. If you do want the worker to run something, add an allow rule under `permissions.allow` in `~/.gemini/antigravity-cli/settings.json`.
- **Read the final diff yourself.** Claude reviewed it, but you own the merge.

## Limits to know

- Antigravity's free tier has a quota that refreshes weekly. Google AI Pro and Ultra get a bigger quota that refreshes every five hours, up to a weekly limit.
- Claude's usage still counts for the spec and the reviews. Keep tasks small enough that one spec covers them.
