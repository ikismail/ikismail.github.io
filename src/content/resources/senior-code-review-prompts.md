---
title: "Staff-level code review prompts that catch what linters miss"
description: "Five focused review passes — correctness, concurrency, API design, security and operability — that turn an AI reviewer into a strict senior colleague instead of a style nitpicker."
date: 2026-12-14
draft: false
keyword: "REVIEW"
tags: ["ai", "prompts", "code-review"]
prompts:
  - title: "Pass 1 — correctness and hidden behaviour changes"
    text: |
      You are a staff engineer reviewing a pull request in a production <React / TypeScript> codebase. This pass is about correctness only.

      What the PR is supposed to do:
      <one paragraph of intent, copied from the ticket>

      Diff:
      <paste git diff>

      Instructions:
      1. Restate the intended behaviour in two sentences. If the diff does anything the intent doesn't mention, flag it as "unrequested behaviour change".
      2. Trace every changed path for: null/undefined, empty collections, off-by-one, wrong comparison operators, missing await, unhandled promise rejections, stale closures, and error paths that silently swallow failures.
      3. For each finding give: file:line, severity (blocker / should-fix / nit), a concrete input or sequence of events that breaks it, and the minimal fix.
      4. Do not comment on naming, formatting or style. If nothing is above "nit", reply "No correctness issues found" and stop.
  - title: "Pass 2 — state, async and race conditions"
    text: |
      Review the same diff only for concurrency and state bugs.

      Check specifically for:
      - double submits and repeated clicks
      - responses arriving out of order (search-as-you-type, fast tab switching)
      - state updates after unmount or navigation
      - effects without cleanup (listeners, timers, subscriptions, AbortController)
      - optimistic updates with no rollback on failure
      - cache keys / invalidation that leave stale data on screen
      - retries on operations that are not idempotent

      For every issue, describe the exact interleaving that triggers it as numbered steps (1. user does X, 2. request A starts, 3. ...), then the fix.
  - title: "Pass 3 — API and design"
    text: |
      Review the public surface this PR adds or changes: component props, hooks, exported functions, HTTP contracts and config.

      Answer:
      - How could a caller misuse this API? Show the misuse.
      - Is there a simpler API with the same power?
      - Is anything a breaking change for existing callers?
      - Does a boolean prop secretly switch between two different components?
      - Which abstraction leaks implementation details?

      Finish with: "If I were the next engineer to touch this, I'd be confused by…". Maximum 5 points, ranked by long-term cost.
  - title: "Pass 4 — security and data handling"
    text: |
      Review the diff for security and privacy problems only:
      - XSS: dangerouslySetInnerHTML, unsanitised HTML/Markdown, user input in href/src (javascript: URLs)
      - secrets or internal URLs shipped in the client bundle
      - authorisation enforced only in the UI
      - PII or tokens written to logs, analytics or error trackers
      - open redirects and unvalidated deep links
      - new dependencies: maintenance status, install scripts, bundle size

      Output a table: Issue | Where | Exploit scenario | Fix | Severity.
  - title: "Pass 5 — operability: will we know when it breaks?"
    text: |
      Assume this PR ships at 6pm on a Friday. Review it for operability and answer with a checklist (✅ / ❌ + what to add):
      - Is it behind a feature flag or otherwise safe to roll back?
      - Are migrations and deploy order safe (old client + new API, new client + old API)?
      - Are errors logged with enough context to debug, without PII?
      - Is there a metric or alert that would tell us it's failing?
      - Do users see a helpful message on failure, not a blank screen?
      - Are loading, empty and error states handled?
links:
  - label: "Google engineering practices — code review"
    url: "https://google.github.io/eng-practices/review/"
  - label: "Conventional Comments (clear review labels)"
    url: "https://conventionalcomments.org/"
---

## How to use these

- **Run the passes separately.** One giant "review this" prompt spreads attention thin. Five focused passes find far more.
- **Always paste the intent.** A reviewer without the ticket can only review syntax. With the intent, it can spot behaviour that wasn't asked for.
- **Ask for a failing input.** Requiring a concrete breaking scenario filters out made-up findings fast.
- **You're still the reviewer.** Treat the output as a first draft of your review comments, and verify each one before posting.
