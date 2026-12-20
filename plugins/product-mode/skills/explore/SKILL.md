---
name: explore
description: Brainstorm UX options, compare interaction designs or explore alternative product flows, including short text-only requests. Also use for interactive mockups and T3 Code prototypes.
---

# Design exploration

Apply [Exhaust the design space](../../principles.md). State what trying the design could settle. A prototype can reveal a hidden choice or help rehearse a workflow. It cannot establish demand.

For a brainstorm, describe distinct approaches in chat. Hold the person, sample content and goal fixed. Change who initiates the work, when the choice is made, or which step disappears. Include the current or simpler path when credible. Explain what each approach makes easier and which failure becomes more likely. If a direction is fixed, concentrate on its unresolved states.

## Choose how to deliver a requested mockup or prototype

Follow the user's current preference first, then any prototype preference in the project's existing instructions. Default to automatic delivery. Do not write settings. A delivery preference alone never requests a prototype.

- **Text only** — describe the interaction as a storyboard. Skip visual tools and files.
- **Standalone** — provide a self-contained HTML file outside application source. Skip inline rendering unless the user also asks for it.
- **Auto or inline** — discover the tools available this turn, including deferred tools. If T3 Code exposes both `html_preview` and `html_render`, read and follow the [T3 Code workflow](references/t3-code.md). Otherwise use an available equivalent or a disposable standalone artifact. If inline delivery was explicitly requested and unavailable, say so. Respect chat-only and no-file constraints.

## Design and verification

Check [existing conventions](../../memory.md) when available. [Stress the Design](../../stress.md) with one meaningful change to the sample data or situation. For an interactive comparison let the person try that change in each option. When revising a previous prototype, preserve accepted constraints and make the difference visible.

Use supplied visual references, design tokens or screenshots. With no references, pick a legible visual direction and state the assumption. Avoid production dependencies, credentials, personal data and real submissions.

Build the smallest complete interaction that exposes the choice. Use realistic fictional content, functional controls and visible feedback. Include a way back and the consequential error or empty state. For alternatives give each a label, an easy switch and equivalent starting data. Preserve the selected scenario when switching options. For requested stress testing, make the consequential variation controllable (role, data volume, timing or failure) and include reset. Make it possible to predict the result, take the action, inspect its simulated effect and recover. Avoid controls that only change the illustration. Keep focus and keyboard operation usable and check a narrow viewport where relevant.

Try the main task, the failure and recovery with available tools. Report which interactions were actually exercised and anything unverified. If rendering is unavailable, provide the artifact or a storyboard and clearly state the limit.

Conclude with the tradeoff, a recommended direction and a neutral task for a real participant. Keep the artifact disposable. Approval of a design alone does not authorize implementation. When moving to [Brief](../brief/SKILL.md), carry the selected option, scenario, confirmed behavior and unresolved edge cases into acceptance examples. Keep simulated results separate from participant observations.
