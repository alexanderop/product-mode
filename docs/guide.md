# From a product question to a decision

Use the [installation instructions](../README.md) once. The examples below use Codex. For Claude Code, replace the leading dollar sign with a slash. Everything after the skill name is ordinary language.

## 1. Find the constraint

```text
$product-mode:start A dispatcher has to open three tabs to reschedule a delivery.
We're considering a new dashboard. What should we learn before committing?
```

A good response distinguishes several possible causes. The dispatcher may be looking for an available driver, waiting for approval or checking a delivery promise. A faster screen would address only some of these. Ask for the last time the process failed and trace the handoffs.

## 2. Bring real evidence

```text
$product-mode:user-research A dispatcher reports spending ten minutes finding
a driver. The shift lead says the delay is waiting for approval. What can we
infer? Give me a neutral observation task.
```

These fictional accounts illustrate disagreement. An observer could record when a request arrived, when someone found an available driver, when approval was requested and when it arrived. Avoid asking whether people like the proposed dashboard.

For market work, supply links or enable a research tool. Ask **“Show me the evidence”** to distinguish what a demo shows from what a vendor claims. Without access, expect questions or a research plan. Keep sensitive customer information out of public projects.

## 3. Explore a choice

```text
$product-mode:explore Assume approval is the bottleneck. Show two approaches
for routine changes under an hour. Brainstorm only.
```

One option might give dispatchers authority within a narrow window. Another might let a supervisor approve grouped requests. The important difference is who carries risk. A policy change needs an authorized decision maker.

```text
$product-mode:explore Make a disposable interactive prototype of those options
using fictional data. Include a late change that needs an exception.
```

Use the same task in both variants. Check what happens when the new time conflicts with another delivery. The host needs a way to create or preview artifacts. Read-only sessions can still produce a storyboard.

## 4. Remember the choice

```text
$product-mode:start Save a decision for delivery-rescheduling. We chose the
supervisor queue for the pilot. Exceptions still need individual approval.
Keep the dispatcher option as deferred. Record the missing baseline.
```

In a new session, ask the agent to read the saved decision and explain the deferred alternative. By default an explicitly saved decision goes in `.product/initiatives/delivery-rescheduling/decision.md`. This is a regular local file. Check your own repository's ignore rules before committing anything.

```text
$product-mode:brief Read the saved delivery-rescheduling decision. Prepare
a handoff with an acceptance example for a rejected change. No implementation.
```

A useful example would preserve the original promise after rejection, tell the dispatcher what happened and allow a corrected request. Flag any proposed details that the decision owner has yet to confirm.

## Manage the installation

If a command is missing, verify the client version, marketplace and plugin, then open a fresh session in the intended environment. A desktop app may use a different profile from a terminal.

| Action | Codex | Claude Code |
|---|---|---|
| Inspect | `codex plugin list` | `claude plugin list` |
| Refresh catalog | `codex plugin marketplace upgrade alexanderop-product-mode` | `claude plugin marketplace update alexanderop-product-mode` |
| Install refreshed version | `codex plugin add product-mode@alexanderop-product-mode` | `claude plugin update product-mode@alexanderop-product-mode` |
| Remove plugin | `codex plugin remove product-mode@alexanderop-product-mode` | `claude plugin uninstall product-mode@alexanderop-product-mode` |
| Remove catalog | `codex plugin marketplace remove alexanderop-product-mode` | `claude plugin marketplace remove alexanderop-product-mode` |

Removing the plugin leaves any project notes you chose to save in place.
