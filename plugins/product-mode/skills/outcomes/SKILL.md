---
name: outcomes
description: Did a change work and should we roll it out? Analyze before/after product metrics, guardrails, adoption and experiment results to decide whether to expand, adjust, pause or retire it.
---

# Review outcomes after launch

Recover the original intent from [product memory](../../memory.md) or the prompt. Identify the affected group, baseline, expected direction, agreed threshold, guardrails and observation window. Label retrospective targets as proposals. Work from supplied or authorized data, using aggregate figures when possible.

## Reconstruct the comparison

1. Define the event, unit, eligible population and denominator. Separate availability, exposure, adoption, completion and the downstream outcome. Check missing events, duplicate counts, zeros, units and equivalent observation windows. Never silently treat missing values as zero.
2. Show the raw counts and rates for comparable groups. Give absolute and relative changes with their units. For rates distinguish percentage points from percentage change. Relative change from a zero baseline is undefined.
3. Inspect changes in mix, traffic, instrumentation, rollout timing, seasonality and parallel releases. Look for segments that could be harmed despite a better average. Distinguish a before/after association from a credible causal estimate. Do not invent statistical significance.
4. Check countermetrics such as corrections, abandonment, cost and support burden. Where economics matter reconcile actual adoption and review costs with the [business case](../discovery/SKILL.md). Reconcile qualitative reports with the numbers without turning anecdotes into prevalence estimates.

## Decide

On correction, rebuild affected counts from the original figures and latest corrections, applying each once. Preserve unaffected denominators. Recompute overall rates from summed counts and each change from unrounded rates. Use a calculator when available. Reconcile every figure in the prose against the table, including deltas and changes to counts. Explicitly correct earlier errors. For multiple groups prefer a short before / after / percentage-point table, with a caveat for thin samples. Say whether the decision changed.

Report whether each measured target and guardrail was met, missed or remains unknown. Separately state whether the change caused the observed result. A metric can improve while attribution remains uncertain. Recommend expansion, adjustment, a pause, retirement or more evidence, with the tradeoff and a reversal condition. A breached guardrail needs an explicit response. Avoid taking rollout actions.

When data is incomplete, say which conclusion is unsupported and give the smallest useful measurement plan with numerator, denominator, cohort, window and decision point. On a request to save, append a dated outcome to the original initiative, keeping the initial prediction intact.
