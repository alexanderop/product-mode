# From a product question to a decision

Use the [installation instructions](../README.md) once. The examples below use Codex. For Claude Code and GitHub Copilot CLI, replace the leading dollar sign with a slash. Everything after the skill name is ordinary language.

## One command for the whole conversation

Use `$product-mode:start` for any product question. Add the task or send the command alone and describe your goal when asked. Follow up in plain language in the same conversation. Each example repeats Start so you can also copy it into a fresh chat with the relevant context.

Direct commands such as `$product-mode:ux-review` are optional shortcuts.

Ask `$product-mode:help` in Codex or `/product-mode:help` in Claude Code or GitHub Copilot CLI for a short menu. Add your situation to get a prompt and a public guide link. For example, “How do I compare two designs in T3 Code without saving a file?” should give you a prompt for the comparison. Sending that prompt starts the work. [See the Help examples](https://alexanderop.github.io/product-mode/playbooks/help/).

## 1. Find the constraint

```text
$product-mode:start A dispatcher has to open three tabs to reschedule a delivery.
We're considering a new dashboard. What should we learn before committing?
```

A good response distinguishes several possible causes. The dispatcher may be looking for an available driver, waiting for approval or checking a delivery promise. A faster screen would address only some of these. Ask for the last time the process failed and trace the handoffs.

## 2. Bring real evidence

```text
$product-mode:start A dispatcher reports spending ten minutes finding
a driver. The shift lead says the delay is waiting for approval. What can we
infer? Give me a neutral observation task.
```

These fictional accounts illustrate disagreement. An observer could record when a request arrived, when someone found an available driver, when approval was requested and when it arrived. Avoid asking whether people like the proposed dashboard.

For market work, supply links or enable a research tool. Ask **“Show me the evidence”** to distinguish what a demo shows from what a vendor claims. Without access, expect questions or a research plan. Keep sensitive customer information out of public projects.

## 3. Explore a choice

```text
$product-mode:start Assume approval is the bottleneck. Show two approaches
for routine changes under an hour. Brainstorm only.
```

One option might give dispatchers authority within a narrow window. Another might let a supervisor approve grouped requests. The important difference is who carries risk. A policy change needs an authorized decision maker.

```text
$product-mode:start Make a disposable interactive prototype of those options
using fictional data. Include a late change that needs an exception.
```

Use the same task in both variants. Check what happens when the new time conflicts with another delivery. The host needs a way to create or preview artifacts. Read-only sessions can still produce a storyboard.

### Prototype delivery in T3 Code

The router and `explore` use the tools visible in the current thread. With T3 Code's `html_preview` and `html_render`, the agent can check a self-contained prototype and attach it directly to the conversation. You can interact with it there. No server, separate tab or repository edit is needed.

| What you ask for | Intended result |
|---|---|
| “Prototype this” | Automatic delivery. Prefer inline when both tools are available. |
| “Use the T3 prototype tool, in chat only” | Inline with a preview check. If unavailable, explain the limit and keep the fallback in chat. |
| “Give me a standalone HTML file” | A disposable file you can open outside the thread, without an inline attachment. |
| “Text only” or “Review only” | No prototype tools or files. |

For a lasting preference, add a sentence to the project instructions your client already reads, such as `AGENTS.md` for Codex or `CLAUDE.md` for Claude Code.

> When I request a prototype, prefer inline delivery in T3 Code. If unavailable, keep the storyboard in chat and leave the repository untouched.

Your current request can override that preference. This is a natural-language instruction. The plugin does not change settings or install an MCP server. An ordinary terminal session can lack T3's tools even if it runs inside the same project. Without them, automatic delivery can use another preview or a standalone file where permitted.

Try a follow-up like “Keep the same data, but let me undo that shift.” Expect a revised attachment. A successful preview confirms the initial layout only. Ask which interactions were actually exercised before relying on them.

## 4. Remember the choice

```text
$product-mode:start Save a decision for delivery-rescheduling. We chose the
supervisor queue for the pilot. Exceptions still need individual approval.
Keep the dispatcher option as deferred. Record the missing baseline.
```

In a new session, ask the agent to read the saved decision and explain the deferred alternative. By default an explicitly saved decision goes in `.product/initiatives/delivery-rescheduling/decision.md`. This is a regular local file. Check your own repository's ignore rules before committing anything.

```text
$product-mode:start Read the saved delivery-rescheduling decision. Prepare
a handoff with an acceptance example for a rejected change. No implementation.
```

A useful example would preserve the original promise after rejection, tell the dispatcher what happened and allow a corrected request. Flag any proposed details that the decision owner has yet to confirm.

## 5. Follow the pilot

```text
$product-mode:start Read the original pilot decision. Here are the first
two weeks of wait times and exceptions. What can we conclude before expanding?
```

Keep the original hypothesis intact. If the team has no baseline, ask for a measurement plan before making a claim about improvement. See [the extended workflows](workflows.md) for product context, review panels and reflection.

## Manage the installation

If a command is missing, verify the client version, marketplace and plugin, then open a fresh session in the intended environment. A desktop app may use a different profile from a terminal.

| Action | Codex | Claude Code |
|---|---|---|
| Inspect | `codex plugin list` | `claude plugin list` |
| Refresh catalog | `codex plugin marketplace upgrade alexanderop-product-mode` | `claude plugin marketplace update alexanderop-product-mode` |
| Install refreshed version | `codex plugin add product-mode@alexanderop-product-mode` | `claude plugin update product-mode@alexanderop-product-mode` |
| Remove plugin | `codex plugin remove product-mode@alexanderop-product-mode` | `claude plugin uninstall product-mode@alexanderop-product-mode` |
| Remove catalog | `codex plugin marketplace remove alexanderop-product-mode` | `claude plugin marketplace remove alexanderop-product-mode` |

For GitHub Copilot CLI use the Claude Code column with `copilot` as the executable. Open `copilot` and type slash commands in its interactive chat. See [the client-specific commands](https://alexanderop.github.io/product-mode/reference/troubleshooting/).

Removing the plugin leaves any project notes you chose to save in place.
