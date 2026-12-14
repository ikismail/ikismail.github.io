---
title: "Debug React performance like a profiler, not a guesser"
description: "Prompts that start from a React Profiler or Web Vitals trace, find the real cause of slow renders and poor INP, and propose fixes ranked by impact — before you reach for useMemo everywhere."
date: 2026-12-11
draft: false
keyword: "PERF"
tags: ["react", "performance", "prompts"]
prompts:
  - title: "Diagnose from evidence, not vibes"
    text: |
      You are a senior React performance engineer. Do not suggest any fix until you've explained the cause.

      Symptom (what the user feels): <e.g. typing in the filter input lags ~300ms on a 2,000-row table>
      Environment: <React 19, Vite, mid-range Android / throttled 4x CPU>
      React Profiler export or flame-graph notes:
      <paste commit durations, "why did this render" output, or a description of the longest commits>
      Relevant components:
      <paste the component tree path and code>

      1. Identify which commits are expensive and which components dominate each one.
      2. For each hot component, classify the cause: (a) renders too often, (b) each render is too expensive, (c) too much DOM, (d) layout thrash / forced reflow, (e) main-thread work outside React.
      3. Point to the exact line that causes it (new object/array/function identity, context value recreated, state lifted too high, derived data recomputed, key instability).
      4. Only then propose fixes, ordered by expected impact per line of code changed.
  - title: "Fix INP (Interaction to Next Paint)"
    text: |
      Our field INP is <e.g. 420ms p75> on <page>. The slow interaction is <click on "Apply filters">.

      Here is the event handler and everything it triggers:
      <code>

      Break the interaction into: input delay, processing time, presentation delay. For each, list what in this code contributes.
      Then propose changes using, where appropriate:
      - startTransition / useDeferredValue for non-urgent updates
      - yielding to the main thread (scheduler.yield or setTimeout chunking) for long tasks
      - moving work off the interaction path (precompute, Web Worker)
      - reducing DOM size (virtualisation) and avoiding layout reads after writes
      Show the before/after code for the top fix and explain how to verify it in DevTools Performance panel.
  - title: "Audit a context provider"
    text: |
      Review this context provider and its consumers for unnecessary re-renders.

      <provider code + 2-3 consumers>

      Tell me:
      - which consumers re-render on every provider update and whether they need to
      - whether the value object is stable
      - whether the context should be split (state vs. dispatch, or by update frequency)
      - whether a selector-based store (useSyncExternalStore, Zustand) would fit better
      Give the smallest change that removes the wasted renders.
  - title: "Bundle and loading budget review"
    text: |
      Here is our bundle analyzer output (top modules by size) and route list:
      <paste>

      Act as a performance budget reviewer with a target of <170 KB gzipped JS on the critical path>.
      1. List the 5 biggest wins: what to remove, replace, lazy-load or split, with estimated KB saved.
      2. Flag duplicate dependencies and libraries pulled in for one function.
      3. Say which code must stay on the critical path for first render and why.
      Output as a table: Change | Saving | Risk | Effort.
links:
  - label: "React docs — Profiler"
    url: "https://react.dev/reference/react/Profiler"
  - label: "web.dev — Optimize INP"
    url: "https://web.dev/articles/optimize-inp"
  - label: "web.dev — Optimize long tasks"
    url: "https://web.dev/articles/optimize-long-tasks"
---

## How to use these

- **Measure first.** Record a React Profiler session (with "Record why each component rendered" on) and a Performance trace with 4x CPU throttling. Paste real numbers.
- **Memoisation is not the default fix.** Most slow screens are caused by state living too high, unstable context values or too much DOM. The prompts push the model to find the cause first.
- **Verify every fix.** Re-run the same recording after the change and compare commit times or INP. If it didn't move, revert it.
