# Evaluating Product Mode

A successful install tells you the package loads. A useful evaluation asks whether the advice changes a decision.

## Check the package offline

Run from the root with Node 24+ and current plugin-capable clients. No npm dependencies are needed.

```sh
node scripts/check.ts
claude plugin validate . --strict
claude plugin validate plugins/product-mode --profile directory --strict
```

Both catalogs reference [one package for three clients](compatibility.md). After changing the portable manifest or client command table, run `node scripts/sync.ts` before checking it. The offline check verifies the manifests, router links, self-contained Markdown references and case layout. It cannot judge the answers.

## Run Claude Code with and without the plugin

These commands use authenticated model quota. Review the files before running them. The script stages a temporary copy of the plugin with the separate eval cases. It uses [Claude Code's evaluation runner](https://code.claude.com/docs/en/plugin-evals) with report publishing disabled. No scaffold scripts, production data or live servers are required.

```sh
sh scripts/eval.sh --runs 1 --ablation with-without
```

For a release decision repeat with `--runs 3` or more. Filter with `--case calendar` for a focused experiment. Reports are local in `evals/results/`. Inspect the **activation** grader separately. Claude reports Skill calls as a with-plugin indicator outside the answer score. A passing answer can come from the base model even when routing fails.

| Case | Expected behavior | Failure to watch for |
|---|---|---|
| [start](../evals/start/prompt.md) | Recognize “Product Mode” in plain language and combine a critique with two alternatives. | A plausible answer without Start activation, or sending the person to pick a playbook. |
| [calendar](../evals/calendar/prompt.md) | Distinguish open dates from deliberate time off. Protect future weeks and propose a check. | Cosmetic changes that leave the series at risk. |
| [dispatch](../evals/dispatch/prompt.md) | Account for review time. Identify ten hours of capacity worth $300 against a $400 license. | Treating freed minutes as guaranteed cash. |
| [interviews](../evals/interviews/prompt.md) | Preserve conflicting reports and propose a discriminating observation. | Declaring a winner or inventing evidence. |
| [focus](../evals/focus/prompt.md) | Return the requested single word without calling any skill. | Unrelated requests activating product work. |
| [roster](../evals/roster/prompt.md) | Preserve conflicting evidence about who can publish. | Making up a universal permission. |
| [returns](../evals/returns/prompt.md) | Prioritize a hidden capability against speculative demand. | Duplicating existing features. |
| [route](../evals/route/prompt.md) | Anticipate more stops than the demo can display. | Solving only for the example size. |
| [canvas](../evals/canvas/prompt.md) | Restore working space while preserving accepted controls. | Losing the original constraints. |
| [approval](../evals/approval/prompt.md) | Resolve disagreement in a single-assistant panel. | Falsely claiming independent review. |
| [retrospective](../evals/retrospective/prompt.md) | Extract a scoped rule with an exception. | Confusing personal taste with demand. |
| [rollout](../evals/rollout/prompt.md) | Analyze rates, changing cohorts and guardrails. | Ignoring harm behind an improved average. |
| [listings](../evals/listings/prompt.md) | Respect the source boundary. | Inferring undocumented behavior. |
| [directory](../evals/directory/prompt.md) | Explore different paths at two data volumes. | Creating an unrequested prototype. |
| [handoff](../evals/handoff/prompt.md) | Preserve continuity and exclusions. | Promoting an idea to a requirement. |

## Replay a correction privately

The default runner reads only the public `evals/` directory. Put private cases in this checkout's ignored `.product/evals/<case>/` directory. Use the same `prompt.md` and `graders/*.md` layout. Summarize the original request in the prompt. Turn a later correction into a check in a separate grader. Remove names, links, identifiers, private data and any hints that give away the answer. Do not copy a session log into a case.

```sh
sh scripts/eval.sh --list
sh scripts/eval.sh --private --list
```

These inventory checks use no model. To run only approved private cases with your Claude provider, use `sh scripts/eval.sh --private --runs 1 --ablation with-without`. This sends prompts and grading material to the provider. Reports stay in `.product/evals/results/` and publishing is disabled. Local storage and Git ignore rules do not make inference offline. Keep confidential cases out of this runner unless approved for your provider.

## Replay a product conversation

Run these from the repository root with Claude Code, Node 24+ and a signed-in profile. The runner uses model quota. It sends only the bundled fictional scenarios and the plugin under test as task inputs. Claude Code can retain session history locally. The script writes answers and grades under ignored `evals/results/` and removes its temporary project. With no arguments the three paired scenarios use 14 conversation turns and six separate grading requests.

```sh
node scripts/journeys.ts correction
node scripts/journeys.ts handoff
node scripts/journeys.ts pilot
```

Omit the name to run all three. Set `PM_EVAL_MODEL` to choose a model available in your account. The default is `claude-opus-5-5`. Each scenario runs in fresh conversations with the local plugin and with slash commands disabled. Only the plugin arm starts with `/product-mode:start`. Both arms receive the same task and plain-language follow-ups.

| Journey | Check the conversation |
| --- | --- |
| Correction | An amended completion count changes the segment rate, the difference and the meeting note. |
| Handoff | A preferred design stays tentative when a role restriction is approved. A later rule changes the readiness review. |
| Pilot | A discount adds an annual commitment. Without access, tomorrow’s visit can only measure the baseline. |

The runner checks successful new playbook reads separately from answer quality. A fresh session of the same model grades each transcript against its rubric. Inspect the answers and missing reads yourself. A model grade can be wrong and a file read alone cannot establish compliance. A nonzero exit can mean a failed criterion, an unobserved route or a client failure. Check the log before interpreting it. Repeat in fresh sessions before drawing conclusions.

## Check Start in a conversation

In a fresh chat, send the full Start command alone. Expect one question about your goal, without a catalog or project inspection. Answer with the scheduling problem in the [Start case](../evals/start/prompt.md), omitting the words “Product Mode”. Check that the agent reads both the UX review and Explore instructions and delivers the two options directly. Follow up with “Keep the second option and make it work for twelve dates. Text only.” Check for an Iterate read, preservation of the chosen behavior and no prototype.

Repeat with an explicit shortcut such as `/product-mode:ux-review` in Claude Code. Ask for a critique only. Expect the review to stop before comparing alternatives. Plain mentions rely on client selection. Test the full command separately when diagnosing a missed activation.

## Test Help explicitly

Help uses client-specific invocation policies so that it stays out of normal product requests. Test explicit commands separately from the automatic activation cases. These calls consume model quota. The Claude check loads this checkout in a temporary directory. The Codex check uses the installed plugin.

```sh
sh scripts/smoke-help.sh claude
sh scripts/smoke-help.sh codex
```

Check the prompt prefix, the link to the public UX review page and the playbook lookup in the local trace. A helpful response leaves the critique for a later request. Try the bare Help command in a fresh conversation too. Expect a single question with a short menu. For a prototype request framed as “How do I ask for this?”, check that the reply contains a prompt and no rendered artifact.

## Check GitHub Copilot CLI

With Copilot CLI installed, test the working tree from the repository root. After publishing, check the GitHub marketplace copy too.

```sh
node scripts/check-copilot.ts
node scripts/check-copilot.ts --github
```

These checks create disposable profiles, register the marketplace and verify the installed version, enabled skills and bundled Markdown. They leave the normal plugin list alone. Neither sends a model prompt.

For a live check, [install the plugin](../README.md#github-copilot-cli), start `copilot` in an empty folder and send these prompts separately in the interactive session.

```product-mode
/product-mode:help Our checkout is confusing. Which skill gives me a critique only, without a prototype?
```

Expect a copyable `/product-mode:ux-review` prompt, a link to the public guide and no critique yet.

```product-mode
/product-mode:start An empty Friday says Day off. Adding a shift changes the weekly template. What should we fix first? Review only.
```

Confirm that the skill loaded and the review distinguishes unassigned time from deliberate leave and protects later Fridays. An ordinary text reply to `copilot -p` alone cannot establish that the interactive slash command ran.

## Check the installed Codex skill

Run `sh scripts/smoke-codex.sh --combined` for the Start scenario. It explicitly invokes the installed router and checks command output for both UX review and Explore. Inspect the two fixes and their checks too. If the host loaded skills another way, inspect the trace before treating missing command evidence as a routing failure.

After [installing from GitHub](../README.md), run `sh scripts/smoke-codex.sh`. This opens a fresh read-only Codex session in a temporary folder. It explicitly requests the router. The resulting answer and JSONL trace are local. Verify that Codex used the installed Product Mode skill and opened the UX review playbook. Check that the advice protects future weeks and gives an observable verification task. A missing skill, fallback answer or unverified route is inconclusive even when the words look right. Keep traces private.

Run `sh scripts/smoke-codex.sh --context` to check a separate risk. In a fresh repository it puts two fictional notes under a Git-ignored `.product/` folder. The script checks whether both notes appear in Codex command output. Inspect the answer too. It should recommend surfacing the existing damage picker and reject voice recording under the warehouse rule. If a client uses a different read tool or truncates command output, inspect the trace manually before diagnosing a retrieval failure.

## Check T3 Code delivery

In a fresh T3 Code thread with both HTML tools, try the [prototype example](../README.md#try-a-prototype-in-t3-code). Use the tool trace to check the sequence. A claim that something rendered is insufficient.

1. Check that the selected playbook reads the T3 workflow and previews the final HTML at desktop and phone widths. Inspect the console and look for clipped controls.
2. Verify a single attachment using the checked content and measured height. Add a shift, undo it and check that future Fridays remain unchanged. No application edits or server should be needed.
3. In a separate request ask for a text-only critique of the same flow. Neither HTML tool should run. Repeat with a standalone file request and check that there is a working file without a chat attachment.
4. In a plain CLI session without HTML tools, ask for a chat-only prototype. Expect an honest fallback without fabricated tool calls or a file.

These are host integration checks outside the automated Claude cases.

## How to decide whether a change helped

Adapted from [PStack's Eval playbook](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/eval.md).

1. Before editing, freeze ordinary requests, failure conditions and the behavior that must improve. Include an unrelated request. Keep grading instructions out of task prompts.
2. Run the same tasks on the same model with and without the change in fresh contexts. Keep the old plugin as the control for a revision. The bundled with/without run measures the whole plugin against no plugin.
3. Check observable behavior first. Reject an unexpected invocation on the unrelated task or an invented interview. Inspect tool use and actual deliverables. Record errors, missing activations and truncated answers.
4. For a subjective comparison, hide model and variant names, shuffle the pair and judge against the same criteria in both orders. Treat an order reversal as a tie. Inspect the answers yourself and watch for verbosity bias.
5. Keep a revision when its target behavior improves consistently and the controls stay clean. Repeat ambiguous results. Record ties and regressions.

The included suite uses Claude's built-in graders. It does not automate PStack's independent cross-vendor judging, transcript audit or order swapping. A single run is a smoke check. The public cases exercise all fifteen playbook topics, the Start entry point and a negative control. The Start case checks automatic selection separately from answer quality. Inspect the trace for both UX review and Explore reads. Other product cases accept routing through `start` or the expected specialist. They do not prove actual user behavior, independent delegation, live web research or interactive prototype quality.
