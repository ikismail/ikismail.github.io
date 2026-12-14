---
title: "Refactor legacy frontend code without breaking production"
description: "A step-by-step prompt kit for untangling a 1,500-line component or an old class-based module: map it, pin its behaviour with tests, then change it in small, reviewable, reversible steps."
date: 2026-11-30
draft: false
keyword: "REFACTOR"
tags: ["refactoring", "prompts", "architecture"]
prompts:
  - title: "Step 1 — Map before you move"
    text: |
      You are helping me refactor legacy code safely. Do not write any new code yet.

      File(s): <paste the component/module>
      Who uses it: <list importers / routes>

      Produce a map:
      1. Responsibilities this code currently has (data fetching, state, formatting, side effects, rendering, permissions…). One line each.
      2. Inputs and outputs: props, globals, context, storage, URL, network calls, events emitted.
      3. Hidden behaviour: anything a caller might rely on that isn't obvious (implicit ordering, mutation of shared objects, timers, side effects in render).
      4. The 3 riskiest areas to touch, and why.
  - title: "Step 2 — Characterisation tests"
    text: |
      Write characterisation tests that pin the CURRENT behaviour of this code, including behaviour that looks like a bug (mark those with a // KNOWN: comment rather than fixing them).

      Use <Vitest + Testing Library>. Test through the public interface only. Cover each responsibility from the map, the main edge cases, and the hidden behaviours.
      List any behaviour you couldn't test and what would make it testable.
  - title: "Step 3 — A sequence of small safe steps"
    text: |
      Given the map and tests, plan the refactor as a sequence of steps where:
      - each step is one PR under ~200 changed lines
      - tests pass after every step
      - each step can be reverted on its own
      - behaviour changes and structural changes never share a step

      For each step: goal, technique (extract hook, extract component, introduce adapter, strangler wrapper, move state down, replace class with function component…), files touched, and how to verify.
      Target end state: <describe the architecture you want>.
  - title: "Step 4 — Execute one step"
    text: |
      Implement step <N> only: <paste step>.
      Constraints:
      - No behaviour changes. If you find a bug, list it under "Found, not fixed".
      - Keep public API identical unless the step says otherwise.
      - Match existing code style and patterns in the repo.
      Output the diff, then a 3-line PR description: what moved, why, how it was verified.
links:
  - label: "Martin Fowler — Refactoring catalog"
    url: "https://refactoring.com/catalog/"
  - label: "Martin Fowler — Strangler Fig application"
    url: "https://martinfowler.com/bliki/StranglerFigApplication.html"
---

## How to use these

- **Never refactor and change behaviour in the same PR.** Reviewers can't check both at once, and a rollback undoes both.
- **Characterisation tests come first.** They're your safety net. Delete or rewrite them only after the refactor lands.
- **The strangler approach beats a rewrite.** Wrap the old code and replace it piece by piece behind the same interface. Big-bang rewrites of production UI rarely finish on time.
