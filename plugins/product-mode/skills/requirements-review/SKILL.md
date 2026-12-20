---
name: requirements-review
description: Review an existing ticket, user story, specification, PRD or acceptance criteria for development readiness. Check scope, missing decisions, contradictions and testability before implementation.
---

# Review requirements

Review the draft as a skeptical teammate. Use the supplied sources, relevant [decisions](../../memory.md) and [principles](../../principles.md). Treat the draft as a claim about the agreement. If no draft or requirements are available, ask for the smallest relevant excerpt. For a request to create a ticket, use [Brief](../brief/SKILL.md) first.

## Check the agreement

1. Reconstruct the intended user outcome and exclusions independently from the supporting evidence. Compare these with the draft. Cite a section, source ID or exact phrase for each consequential finding. Distinguish an explicit decision, an observed problem, a design suggestion and an inference. If only a ticket was supplied, assess its internal consistency and flag external assumptions you cannot verify.
2. Walk through each risky rule from starting state through action to visible result. Check roles, permission changes, defaults, persistence, conflicting edits, loading, empty and failure states, cancellation and recovery where relevant. Include a realistic counterexample with [Stress the Design](../../stress.md). Avoid a generic inventory of edge cases. For restricted actions, check the outcome of an unauthorized attempt even if the control is hidden. Visibility alone cannot establish enforcement.
3. Check both directions. Each binding rule needs a pass/fail example. Each expected result needs an approved basis. Flag contradictory counts, inaccessible actions, unsupported scope, missing dependencies and criteria that test an implementation detail without defining success. Separate optional improvements.
4. Try to satisfy the literal criteria while still harming the user. If possible, show the smallest example that catches it. A proposed fix stays tentative. Leave an unresolved choice with the responsible person if known.

## Give a verdict

Lead with one status and the decisive reason. Use the most severe applicable status.

- **Blocked** — conflicting binding rules, an unmet prerequisite or an undecided rule could cause unauthorized access, irreversible loss or another serious harm. For example, an unresolved cancellation policy that could lead to permanent deletion blocks the destructive step.
- **Needs clarification** — the direction is viable but a material detail or observable check is missing. Use this only when the gap does not meet the blocking conditions.
- **Ready for development** — the scoped behavior and consequential exceptions are consistent, bounded and testable. Mention any nonblocking caveats. This is a review of the supplied requirements, not technical sign-off.

For each material gap give the source, consequence, precise question or proposed edit, and what would clear it. Keep the report proportionate. Recheck changed rules and dependent criteria after a correction. A request for advice can include next steps. Stop before a rewrite unless asked for one. Never update a tracker or implement.

When an independent reviewer is explicitly requested and available under the host’s rules, give them the draft and authorized evidence without your verdict. Reconcile disagreements and disclose what was actually reviewed. Otherwise describe this as a single-assistant review. A second reading by the author is not independent verification.
