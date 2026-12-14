---
title: "Frontend system design: prompts for real architecture decisions"
description: "Use AI as a sparring partner for frontend architecture — rendering strategy, state boundaries, data fetching, offline and real-time — and for practising senior-level system design interviews."
date: 2026-11-21
draft: false
keyword: "DESIGN"
tags: ["architecture", "system-design", "prompts"]
prompts:
  - title: "Architecture sparring partner"
    text: |
      You are a principal frontend engineer. I'll describe a product; challenge my design rather than agreeing with it.

      Product: <e.g. a hospital ops dashboard: 40 wards, live bed status, nurses on tablets, flaky Wi-Fi>
      Constraints: <team size, existing stack, SLAs, devices, compliance>
      My proposed design: <rendering, state, data layer, real-time, deployment>

      1. Ask me the 5 questions that would most change the design (then assume reasonable answers and continue).
      2. Evaluate my design on: perceived performance, correctness of data under concurrency, offline/poor network, scalability of the codebase (teams, ownership), observability, cost.
      3. Propose an alternative where you disagree, with the trade-off stated plainly.
      4. List decisions that are hard to reverse later — those deserve an ADR.
  - title: "Choose a rendering strategy"
    text: |
      For each route below, recommend a rendering strategy (static, SSR, streaming SSR, ISR/revalidate, CSR, islands) and a caching policy.

      Routes and their data:
      <e.g. /pricing — changes monthly; /dashboard — per-user, real-time; /blog/:slug — CMS; /search — query-dependent>

      Output table: Route | Strategy | Cache (CDN/browser, TTL, invalidation) | Why | What would make you change it.
      Note SEO and Core Web Vitals impact for each.
  - title: "State and data-fetching boundaries"
    text: |
      Classify every piece of state in this app as: server cache, URL state, form state, local UI state, global client state, or derived. Then recommend where each should live and which tool fits (e.g. TanStack Query, URL search params, React Hook Form, useState, a small store).

      App description and current state code: <paste>

      Call out state that is duplicated, stored when it could be derived, or global when it could be local. Include cache invalidation rules for every mutation.
  - title: "Mock interview: senior frontend system design"
    text: |
      Run a 45-minute senior frontend system design interview with me. Topic: <e.g. design a collaborative kanban board like a lightweight Trello>.

      Rules:
      - Ask one question at a time and wait for my answer.
      - Probe like a real interviewer: requirements, API design, component architecture, state, real-time sync and conflicts, performance (virtualisation, optimistic updates), accessibility, testing, rollout.
      - Push back when I'm vague.
      - At the end, score me 1-4 on: requirement gathering, architecture, trade-off reasoning, depth, communication — with specific examples from my answers and what a strong candidate would have said.
links:
  - label: "GreatFrontEnd — Front end system design"
    url: "https://www.greatfrontend.com/front-end-system-design-playbook"
  - label: "patterns.dev — Rendering patterns"
    url: "https://www.patterns.dev/vanilla/rendering-patterns"
  - label: "TanStack Query — Overview"
    url: "https://tanstack.com/query/latest/docs/framework/react/overview"
---

## How to use these

- **Give real constraints.** "Design a dashboard" gets generic answers. "40 wards, flaky Wi-Fi, 3 engineers" gets useful ones.
- **Ask it to disagree.** Models default to agreeing with you. The prompts force a critique and alternatives.
- **Record the decision.** When you settle a hard-to-reverse choice, write a short ADR (see the RFC resource) so the next engineer knows why.
