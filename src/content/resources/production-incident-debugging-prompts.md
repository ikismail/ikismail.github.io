---
title: "Production incident prompts: from alert to root cause to postmortem"
description: "A calm, structured way to debug a live frontend incident with AI — triage, hypothesis ranking, log analysis, a safe mitigation plan and a blameless postmortem draft."
date: 2026-12-08
draft: false
keyword: "INCIDENT"
tags: ["debugging", "prompts", "production"]
prompts:
  - title: "Triage: what do we know, what do we do first?"
    text: |
      You are the incident commander's assistant. Be brief and structured. We are mid-incident.

      Alert / report: <e.g. checkout error rate jumped from 0.4% to 9% at 14:05 IST, mostly iOS Safari>
      Recent changes (last 48h): <deploys, flags flipped, config, dependency bumps, backend releases>
      What we've checked so far: <list>

      Reply with exactly these sections:
      1. Impact — who is affected, how badly, is it growing?
      2. Most likely causes — max 4, ranked, each with the single fastest check that would confirm or rule it out.
      3. Mitigate now — the safest reversible action (rollback, flag off, traffic shift) and its risk.
      4. Don't do yet — risky actions to avoid until we know more.
  - title: "Read the logs / stack traces with me"
    text: |
      Here are error-tracker samples and logs from the incident window. Treat them as evidence, and say when something is inference.

      <paste 5-20 grouped stack traces, breadcrumbs, request/response samples, with timestamps>

      1. Group the errors by probable root cause, not by message text.
      2. For each group: first-seen time, affected browsers/versions/routes, and what the breadcrumbs show the user did just before.
      3. Correlate with the change list: <deploy times>. Which change lines up with the first occurrence?
      4. What's missing from the logs that would make this obvious next time?
  - title: "Hypothesis to proof"
    text: |
      My leading hypothesis is: <e.g. the new payment SDK version throws on Safari 16 because of an unsupported regex lookbehind>.

      Help me prove or disprove it in under 15 minutes:
      - the minimal reproduction (exact browser, steps, account state)
      - what I should see if the hypothesis is true vs false
      - a one-line check in production data that supports it (query, dashboard filter)
      Then argue against it: what else would produce the same symptoms?
  - title: "Blameless postmortem draft"
    text: |
      Draft a blameless postmortem from these notes. Write for engineers and product managers; no blame, no adjectives like "simply" or "obviously".

      Timeline notes: <paste raw Slack timeline>
      Root cause: <one paragraph>
      Fix: <what shipped>

      Sections: Summary (3 sentences), Impact (numbers), Timeline (UTC + local), Root cause, Trigger vs. contributing factors, What went well, What went poorly, Where we got lucky, Action items (owner placeholder, priority, type: prevent / detect / mitigate).
      Action items must be specific and testable — "add monitoring" is not acceptable; "alert when checkout 5xx > 2% for 5 min" is.
links:
  - label: "Google SRE book — Postmortem culture"
    url: "https://sre.google/sre-book/postmortem-culture/"
  - label: "Atlassian — Incident postmortem template"
    url: "https://www.atlassian.com/incident-management/postmortem/templates"
---

## How to use these

- **Mitigate before you fix.** Rollback or turn the flag off first. Root-causing can wait until users stop seeing errors.
- **Paste timestamps and the change list.** Most frontend incidents line up with a deploy, a flag or a third-party script change. Correlation is the fastest lead.
- **Keep the AI in an assistant role.** It ranks hypotheses and drafts text. You decide what to roll back.
- **Write the postmortem within 48 hours**, while the details are still fresh.
