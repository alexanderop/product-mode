---
name: brief
description: Prepare a product brief or engineering handoff from chosen user journeys, research and decisions, including business rules and observable acceptance examples.
---

# Product brief

Apply [Remember why](../../principles.md). Recover [project decisions](../../memory.md) and supporting evidence. Look up named initiatives directly under `.product/initiatives/<name>/decision.md`, including when the folder is hidden. If no direction is approved, label the document a proposal and identify what would settle it. Keep application source and delivery work outside this handoff.

Separate confirmed behavior from proposals before drafting. A possible situation is not an agreed handling rule. For example, “the device might lose power” leaves recovery behavior open. Keep it out of binding acceptance examples. If the expected result is undecided, ask the question or label the entire example as a proposal. Never silently add exclusive permissions or defaults.

Write only the sections the recipient needs. For a short handoff give the agreement, one concrete acceptance example, exclusions and the most important unresolved question.

- **Decision and outcome.** Who needs what, which problem it solves, the current baseline if available, the desired change and a guardrail against harm.
- **Evidence and limits.** Link important claims to a source. Separate observed problems, hypotheses and choices. Mention rejected alternatives and what would reopen them.
- **Journey and rules.** Describe the trigger through completion. Name roles, permissions, defaults, meaningful states, persistence and recovery. Clarify what stays unchanged. Link a selected prototype and call out any fictional data or behavior.
- **Acceptance examples.** For each risky rule, give a concrete starting state, user action and observable result. Carry over the most consequential [design variation](../../stress.md) and what must remain true. Keep unapproved variants separate from requirements. Avoid prescribing internal architecture.
- **Boundaries.** List exclusions, unresolved decisions, feasibility checks and how the outcome will be measured. Preserve disagreement rather than filling gaps with a guess.

Check each requirement and each expected result against an explicit decision. Move unsupported details out of the committed scope. Return the brief in chat unless asked for a file. Use [product memory](../../memory.md) when saving or resuming. Stop before implementation.

## Carry a decision into delivery

For a handoff after exploration, lead with changed rules. Trace consequential criteria to a decision, source or test result. Include the chosen prototype state, role, sample and failure or recovery that must survive. A mock interaction demonstrates a proposal. It cannot confer approval. If facts and proposals are mixed, label confirmed, proposed and open items separately. Do not promote “leaning toward” to scope.

When asked to split work, slice by independently useful user outcomes. For each story give the actor, outcome, scope, exclusions, source, observable acceptance example and prerequisites. Keep permission checks and recovery with the action they protect. Test actual rejection of an unauthorized attempt, including when a hidden control is bypassed. Order dependent stories and check that all agreed rules are covered without duplicating or inventing requirements. If a split would ship an unsafe intermediate state, keep the slice together and explain why.

For a requested readiness check, apply [Requirements review](../requirements-review/SKILL.md) to the result. Return drafts in chat. Do not file tickets.
