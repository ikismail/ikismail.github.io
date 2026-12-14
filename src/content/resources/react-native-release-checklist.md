---
title: "React Native release readiness: prompts and a pre-ship checklist"
description: "What I check before an app goes to the App Store and Play Store: crash-prone code, startup time, list performance, permissions, offline behaviour and store-review traps — as prompts you can run on your own codebase."
date: 2026-11-17
draft: false
keyword: "SHIP"
tags: ["react-native", "mobile", "prompts"]
prompts:
  - title: "Pre-release risk review"
    text: |
      You are a senior React Native engineer doing a release-readiness review for version <x.y.z>.

      Changes since last release: <git log --oneline or changelog>
      Key screens touched: <list>
      Code for the riskiest changes: <paste>

      Review for:
      - crashes: unguarded native module calls, undefined params from navigation/deep links, JSON.parse on untrusted data, missing error boundaries
      - platform differences: iOS vs Android permissions, back button, keyboard avoiding, safe areas, font scaling
      - offline and slow network: timeouts, retries, what the user sees
      - data migrations: persisted storage schema changes and what happens to users upgrading from 2 versions back
      Output: Risk | Where | How it fails for the user | Fix or test to add | Must fix before release (yes/no).
  - title: "List and startup performance"
    text: |
      Review this screen for mobile performance:
      <paste FlatList/FlashList screen and item component>

      Check: item component memoisation, stable keyExtractor, getItemLayout or estimatedItemSize, images (size, caching, placeholder), work done in render, inline functions passed to list items, and JS-thread work during scroll.
      Then, given our startup sequence <paste App.tsx / root providers>, list what can be deferred until after first screen paint.
  - title: "Store review trap check"
    text: |
      We're submitting to the Apple App Store and Google Play. Based on this feature list and permission usage:
      <features, permissions, login methods, payments, user-generated content, tracking SDKs>

      List the review guidelines we're most likely to be rejected under, why, and what to change or explain in review notes. Cover: account deletion, Sign in with Apple requirement, in-app purchase rules, permission purpose strings, privacy nutrition labels / Data safety form, UGC moderation, and minimum functionality.
links:
  - label: "React Native — Performance overview"
    url: "https://reactnative.dev/docs/performance"
  - label: "Apple — App Review Guidelines"
    url: "https://developer.apple.com/app-store/review/guidelines/"
  - label: "Google Play — Developer policy center"
    url: "https://play.google.com/about/developer-content-policy/"
---

## Pre-ship checklist

- Tested on the **oldest supported OS** and a low-end Android device, not only the simulator.
- **Upgrade path tested:** install the current store version, use it, then upgrade to the release build.
- Crash reporting and source maps / dSYMs uploaded for this build.
- Release behind a **staged rollout** (Play) or **phased release** (App Store), with a clear rollback plan (OTA update or flag).
- Deep links and push notifications tested from a **killed app** state.
- Permission prompts appear **in context** with a pre-prompt explaining why.
- **Accessibility:** largest font size and screen reader pass on the main flow.
