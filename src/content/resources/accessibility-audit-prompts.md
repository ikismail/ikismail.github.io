---
title: "Accessibility audit prompts mapped to WCAG 2.2"
description: "Turn AI into a practical a11y reviewer: component-level audits, keyboard and screen-reader walkthroughs, and accessible-name fixes — each finding tied to a WCAG criterion and a concrete code fix."
date: 2026-11-26
draft: false
keyword: "A11Y"
tags: ["accessibility", "prompts", "react"]
prompts:
  - title: "Component audit against WCAG 2.2 AA"
    text: |
      You are an accessibility specialist auditing a React component against WCAG 2.2 AA.

      Component code (JSX + CSS): <paste>
      What it does: <e.g. combobox for selecting a customer, with async search>

      For each issue output: WCAG criterion (number + name) | Who is affected (screen reader, keyboard, low vision, cognitive, motor) | Problem | Fix (code).
      Check at least: semantics and roles, accessible names, keyboard operation and focus order, visible focus (2.4.7, 2.4.11), focus not obscured, target size (2.5.8), colour contrast, error identification, status messages announced (4.1.3), motion/reduced-motion.
      If a native HTML element would remove the need for ARIA, say so first — the first rule of ARIA is don't use ARIA when HTML does the job.
  - title: "Keyboard-only walkthrough"
    text: |
      Simulate a keyboard-only user completing this flow: <e.g. open the filter drawer, pick two filters, apply, close>.
      Page code: <paste relevant components>

      Write the walkthrough as numbered steps: key pressed → where focus goes → what's announced/visible.
      Flag every step where focus is lost, trapped, invisible, or moves somewhere unexpected, and every action that's mouse-only. Then give fixes, including focus management on open/close (return focus to the trigger).
  - title: "Screen reader announcement review"
    text: |
      For this UI, write what VoiceOver (macOS/iOS) and TalkBack would announce for each interactive element and each dynamic update:
      <paste component>

      Point out: unlabeled icon buttons, duplicate or vague names ("click here", "button"), missing state (expanded, selected, pressed, invalid), updates that happen silently (toasts, validation, loading results), and over-announcement (live regions firing too often). Provide corrected JSX.
  - title: "React Native accessibility pass"
    text: |
      Audit this React Native screen for accessibility on iOS and Android:
      <paste screen code>

      Check accessible, accessibilityLabel/Hint, accessibilityRole, accessibilityState, grouping of related elements, focus order, touch target size (44x44 pt iOS / 48x48 dp Android), Dynamic Type / font scaling without clipping, and reduce-motion. Give fixes per element.
links:
  - label: "WCAG 2.2 quick reference"
    url: "https://www.w3.org/WAI/WCAG22/quickref/"
  - label: "ARIA Authoring Practices Guide (APG)"
    url: "https://www.w3.org/WAI/ARIA/apg/"
  - label: "axe-core for Playwright"
    url: "https://playwright.dev/docs/accessibility-testing"
---

## How to use these

- **AI audits are a first pass, not a certificate.** Always confirm with a real screen reader (VoiceOver: Cmd+F5 on Mac) and keyboard-only testing.
- **Fix with HTML first.** A real `<button>` or `<dialog>` fixes more issues than a stack of ARIA attributes.
- **Add automated checks to CI** (axe-core with Playwright) so the easy issues never come back. The prompts are for the issues that automation can't catch.
