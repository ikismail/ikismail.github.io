---
title: 'Let one Claude project message another: setup and copy-paste prompts'
description: 'How to use messaging between Claude projects (beta, Pro, Max and Ultra): what you need, the permission it asks for, how to turn it off, and ready-to-use prompts for a product project and its website project.'
date: 2026-12-24
keyword: PROJECTS
tags:
  - ai
  - claudecode
  - workflow
instagram: https://www.instagram.com/reel/DhUWaICvk6B/?utm_source=ig_web_copy_link&avpt=NTc4MTIwNjQ2YQ==
youtube: ''
cover: /uploads/cover-1.jpg
prompts:
  - title: Build in one project, update the website from another
    text: |-
      Add [feature] to the product.
            When it is finished and the tests pass, message my [Website] project with:
            - the feature name
            - what it does, in two simple sentences
            - who can use it
            Ask it to add this to the features page.
  - title: Ask the other project a question
    text: Ask my [Website] project which pages still describe the old version of [feature].
  - title: Hand over a bug
    text: |-
      Send this error to my [Mobile app] project and ask for a fix:
            [paste the error]
files: []
links:
  - label: 'Changelog: Projects can now message each other (22 Dec 2026)'
    url: https://claude.com/changelog/projects-can-message-each-other
  - label: 'Docs: Message another project'
    url: https://code.claude.com/docs/en/claude-projects#message-another-project
draft: false
---

```plain
## What changed


If you keep a product in one Claude project and its website in another, you used to finish the feature in the first one, open the second one and explain everything again. Now Claude in one project can message Claude in another. You can ask for both jobs in one prompt.


## What you need


- A **Pro, Max or Ultra** plan. Messaging between projects is in beta and may change.
- Two projects under **Projects** at [claude.ai/code](https://claude.ai/code), or in the Code tab of the desktop app. If you don't see Projects, look in the **More** menu.
- For code: each project's repository on github.com, connected to Claude.


These are Claude's own Projects. Two ordinary folders on your computer can't message each other just by being there.


## Set it up


1. Create one project for the product and one for the website. Give them clear names, because you'll use the names in your prompts.
2. Open the product project and send the first prompt above. Name the website project in it.
3. The first time, Claude shows you the message and asks before sending it:
   - **Allow once** sends this message.
   - **Always allow** sends it and lets these two projects message each other from then on.
   - **Deny** doesn't send it.
4. If the other project replies, the reply appears in the conversation you sent the message from.


It only runs without stopping to ask you after you choose **Always allow**. Start with **Allow once** and read the message first.


## Turn it off


Open **Project settings > General** and turn off **Let this project and other projects message each other**. This also clears the project's Always allow choices. The setting is on by default.


## Before you rely on it


- Projects use your plan's limits faster than a single session does, so start with small tasks.
- Check the website change yourself before it goes live.
```
