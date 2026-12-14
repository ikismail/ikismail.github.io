---
title: "RFC and ADR templates that get decisions made"
description: "A lean technical design doc (RFC) template, an Architecture Decision Record template, and prompts that turn messy notes into a clear proposal and then stress-test it before review."
date: 2026-11-12
draft: false
keyword: "RFC"
tags: ["architecture", "writing", "templates"]
prompts:
  - title: "Turn notes into an RFC"
    text: |
      Turn my rough notes into a technical RFC using the template below. Keep it under 2 pages. Use plain language, active voice, no marketing words. Where my notes are missing something, write "TODO: <question>" instead of inventing it.

      My notes:
      <paste notes, Slack threads, whiteboard summary>

      Template:
      # <Title>
      Status: Draft | Owner: <name> | Reviewers: <names> | Decision by: <date>
      ## Problem — what hurts today, for whom, with evidence (numbers, incidents, tickets)
      ## Goals / Non-goals — bullet lists; non-goals are mandatory
      ## Proposal — the design, with one diagram described in text
      ## Alternatives considered — at least 2, including "do nothing", with why not
      ## Risks and mitigations
      ## Rollout — flags, migration, backwards compatibility, how we roll back
      ## Success metrics — how we'll know in 30/90 days
      ## Open questions
  - title: "Stress-test the RFC before review"
    text: |
      Review this RFC as three different reviewers, each in their own section:
      1. A skeptical staff engineer: where is the design weakest? What fails at 10x scale or under partial failure?
      2. The on-call engineer: how will this break at 3am, and will we know?
      3. A product manager: is the problem real and worth this cost? What's the smallest version that delivers most of the value?

      End with the 5 questions I should be ready to answer in the review meeting.

      RFC:
      <paste>
  - title: "Write an ADR"
    text: |
      Write an Architecture Decision Record for this decision. Maximum one page.

      Decision: <e.g. use TanStack Query for all server state instead of Redux>
      Context: <why we're deciding now>

      Format:
      # ADR-<number>: <decision as a short statement>
      Date | Status (Proposed / Accepted / Superseded by ADR-x)
      ## Context — forces at play, constraints
      ## Decision — what we will do, in one paragraph
      ## Consequences — positive, negative, and what becomes harder
      ## Alternatives — one line each and why rejected
links:
  - label: "Michael Nygard — Documenting architecture decisions"
    url: "https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions"
  - label: "ADR GitHub organisation — templates"
    url: "https://adr.github.io/"
  - label: "Design Docs at Google"
    url: "https://www.industrialempathy.com/posts/design-docs-at-google/"
---

## How to use these

- **RFC for big or cross-team changes, ADR for any hard-to-reverse decision.** ADRs are short. Write them as soon as you decide, while the context is still fresh.
- **Non-goals matter most.** They stop scope creep in the review meeting.
- **Set a decision date.** An RFC without a deadline stays a draft forever.
- **Keep ADRs in the repo** (`docs/adr/`) so they're versioned next to the code they explain.
