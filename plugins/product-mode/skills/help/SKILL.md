---
name: help
description: Help someone use Product Mode, choose a playbook or principle, troubleshoot setup, or draft a prompt. Use when explicitly asked for Product Mode guidance.
disable-model-invocation: true
---

# Product Mode help

Answer the question about using Product Mode. For every playbook recommendation, include one complete prompt in a fenced code block, even when the question only asks which skill to use. Treat a task described inside a help request as an example to turn into a prompt. Leave the actual work for the user to start. Even “prototype this” inside a proposed prompt is only text.

Use the current conversation and the installed plugin's own files. Read the relevant instructions as reference material only. Do not invoke another skill, inspect project files or history, browse, delegate, run setup, render a prototype or save anything during help.

## Find the question

If the user gives a situation, go straight to it. For a bare help command with no clear topic, ask **one** short question with choices and wait. Offer setup, choosing a playbook, writing a prompt, fixing an unexpected result, or remembering a project decision. Link to the [playbook chooser](https://alexanderop.github.io/product-mode/choose/). Skip the catalog unless requested.

## Choose a source

- **Picking a skill or writing a prompt.** Read the routing table in [Start](../start/SKILL.md), then the relevant linked skill before recommending it. The installed skill owns the behavior. Default to `start` plus the task, even for one focused question. If the person specifically asks which skill or shortcut to use, give the relevant direct command. They never need to learn the playbook names. Help explains how. Start performs the requested work.
- **Steering a response.** Read [Principles](../../principles.md). A principle is a phrase to include in a prompt, never a separate command. For a layout that only works with ideal data, read [Stress the Design](../../stress.md). Explain which variable to change and what should stay true.
- **Troubleshooting a prototype.** Read [Explore](../explore/SKILL.md) and, for inline delivery, its [T3 Code instructions](../explore/references/t3-code.md). A brainstorm stays in text. Inline delivery needs both HTML tools. Help can explain how to request it without claiming those tools are available. For feedback on an existing version, read [Iterate](../iterate/SKILL.md) and preserve accepted constraints.
- **Remembering work.** Read [Product memory](../../memory.md). Explain how to request a save, then resume in the same project. For recurring corrections read [Reflect](../reflect/SKILL.md). Suggest specific redacted excerpts or bounded, authorized sources. A request for help grants no history access.
- **Installation, missing commands or updates.** Read [client setup](references/setup.md). Prefer the target client over the one answering. Give the relevant terminal step and how to verify it. Never assume a particular version, profile or installation state.

## Reply

Use the conversation's language. Explain the recommendation in a sentence. Skip extra checklists and estimates.

For a task, put the command **and the task** together in one fenced code block. A command name alone is incomplete. Match the target client, defaulting to the current host. In GitHub Copilot CLI and Claude Code use `/product-mode:<name>`. Only Codex uses `$product-mode:<name>`. Keep the plugin prefix even for Help. If a tool lists a short skill name, still use the full chat command. Preserve the person's goal, evidence, constraints and stopping point. Include an observable check where useful. Avoid fabricated facts and sensitive details. For example, a Copilot CLI user asking how to compare a pilot to its baseline could send this prompt.

```text
/product-mode:start Compare our pilot to the baseline. Did we meet the target without increasing errors? Flag missing data. Give a recommendation only.
```

For setup give terminal commands instead. For a bare menu or a factual question with no task, omit the prompt. Ask which client only if it cannot be inferred and affects the answer.

End with one relevant public link. For a skill, use `https://alexanderop.github.io/product-mode/playbooks/<name>/` with the actual directory name. For other questions use [installation](https://alexanderop.github.io/product-mode/install/), [troubleshooting](https://alexanderop.github.io/product-mode/reference/troubleshooting/), [T3 prototypes](https://alexanderop.github.io/product-mode/guides/prototype/), [saved decisions](https://alexanderop.github.io/product-mode/guides/decision/), [reflection](https://alexanderop.github.io/product-mode/guides/reflection/), [principles](https://alexanderop.github.io/product-mode/reference/principles/) or [stress checks](https://alexanderop.github.io/product-mode/reference/stress/). Leave out local paths to installed skills.
