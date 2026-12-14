---
title: "Tests that catch regressions, not tests that chase coverage"
description: "Prompts for deciding what to test, writing behaviour-first tests with Testing Library and Playwright, and hunting the flaky tests that slow your team down."
date: 2026-12-04
draft: false
keyword: "TESTS"
tags: ["testing", "prompts", "react"]
prompts:
  - title: "Decide what's worth testing"
    text: |
      You are a senior engineer planning tests for this feature. Our goal is confidence per minute of CI, not coverage %.

      Feature description: <what it does and who uses it>
      Code: <paste components, hooks, API layer>
      Existing tests: <paste or "none">

      Produce a test plan table: Behaviour | Risk if broken (high/med/low) | Best level (unit / component / integration / e2e) | Why that level.
      Rules:
      - Prefer component/integration tests through the public UI over unit tests of internals.
      - E2E only for the 1-3 journeys that would cost money or trust if broken.
      - Call out anything that's hard to test and suggest the design change that would make it testable.
  - title: "Write behaviour-first component tests"
    text: |
      Write React Testing Library tests (Vitest) for this component, following these rules:
      - Query by role and accessible name (getByRole), never by class or test id unless there's no accessible alternative.
      - Use user-event, not fireEvent.
      - Mock the network at the boundary with MSW, not by mocking our own hooks.
      - Cover: happy path, loading, empty, error, and one edge case that would most likely regress.
      - Each test name reads as a sentence about user-visible behaviour.
      - No snapshot tests.

      Component and its API calls:
      <paste>
  - title: "Playwright journey test that won't flake"
    text: |
      Write a Playwright test for this critical journey: <e.g. sign in → add item → checkout with test card → see confirmation>.

      Requirements:
      - Use getByRole/getByLabel locators and web-first assertions (expect(...).toBeVisible()), never waitForTimeout.
      - Set up state through the API or storage state, not through the UI, except for the step under test.
      - Make test data unique per run so tests can run in parallel.
      - Add a trace-on-first-retry config and explain what to look at when it fails.
  - title: "Hunt a flaky test"
    text: |
      This test fails roughly <1 in 15> runs on CI but passes locally.

      Test code: <paste>
      Component/code under test: <paste>
      Failure output from CI (2-3 samples): <paste>

      List the likely sources of non-determinism in order: timing/animation, shared state between tests, unawaited promises, date/time/timezone, random data, test order, network, resource limits on CI.
      For each, give the evidence for or against it from what I pasted and the change that would remove it. Don't suggest adding retries or longer timeouts as a fix.
links:
  - label: "Testing Library — Guiding principles"
    url: "https://testing-library.com/docs/guiding-principles"
  - label: "Playwright — Best practices"
    url: "https://playwright.dev/docs/best-practices"
  - label: "Kent C. Dodds — The testing trophy"
    url: "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications"
---

## How to use these

- **Test behaviour, not implementation.** If a refactor that keeps behaviour the same breaks your tests, they were testing the wrong thing.
- **Keep e2e small.** A handful of rock-solid journeys beats a hundred flaky ones.
- **Quarantine flaky tests the same day** and fix them within the week. A flaky test teaches the team to ignore red builds.
