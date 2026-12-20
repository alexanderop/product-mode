---
name: brief
description: Prepare a product brief or engineering handoff from chosen user journeys, research and decisions, including business rules and observable acceptance examples.
---

# Product brief

Apply [Remember why](../../principles.md). Use prior decisions and supporting evidence. If no direction is approved, label the document a proposal and identify what would settle it. Keep application source and delivery work outside this handoff.

Write only the sections the recipient needs.

- **Decision and outcome.** Who needs what, which problem it solves, the current baseline if available, the desired change and a guardrail against harm.
- **Evidence and limits.** Link important claims to a source. Separate observed problems, hypotheses and choices. Mention rejected alternatives and what would reopen them.
- **Journey and rules.** Describe the trigger through completion. Name roles, permissions, defaults, meaningful states, persistence and recovery. Clarify what stays unchanged. Link a selected prototype and call out any fictional data or behavior.
- **Acceptance examples.** For each risky rule, give a concrete starting state, user action and observable result. Include the important exception or failure. Avoid prescribing internal architecture.
- **Boundaries.** List exclusions, unresolved decisions, feasibility checks and how the outcome will be measured. Preserve disagreement rather than filling gaps with a guess.

Check that each major requirement answers a stated need or explicit constraint. Flag orphan requirements. Return the brief in chat unless asked for a file. Use [product memory](../../memory.md) when saving or resuming. Stop before implementation.
