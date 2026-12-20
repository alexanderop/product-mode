# Product Mode in an existing project

Start with `$product-mode:start` in Codex or `/product-mode:start` in Claude Code or GitHub Copilot CLI. The following examples use the individual playbooks so you can also try one in isolation. The shared example is a fictional inventory app.

## 1. Recover context

> **understand** — Map the handheld scanner from the attached guide and these two screenshots. The old guide says only managers can adjust stock. The operator's screen has an Adjust button. Save the map and flag what we should verify.

Expect a distinction between seeing the button and being authorized to submit. A useful next observation is to watch an operator carry a correction through to confirmation on a demo account.

On a save request, the playbook reuses existing team notes or starts a small [product workspace](../plugins/product-mode/memory.md). `PRODUCT.md` holds the big picture. Roles, journeys, design conventions, approved principles and decision history can live in separate notes as they grow. There is no background indexing. To resume, point a new session at the same workspace and ask it to use the saved context.

## 2. Choose a problem

> **opportunities** — In the last eight observed counts, five operators left the scanner to look up damaged stock. Our app already has a damage reason in a submenu. Another vendor supports voice commands. What should we improve next?

First find out why a capability that already exists is missed. A reasonable first trial would move the damage reason into the counting flow. Check whether people complete a count without leaving the scanner and whether incorrect adjustments increase. A competitor's voice feature is a lead to investigate. The observations alone cannot establish demand for voice.

## 3. Stress the design and revise it

> **explore** — Prototype two ways to report damage. Let me try a shelf with three items and a shelf with forty. Keep the active item visible.

[Stress the Design](../plugins/product-mode/stress.md) checks whether changing one realistic condition breaks the task. Use the same items and goal in each alternative. For the crowded shelf, locate the active item, report damage and undo it. Confirm the neighboring item is unchanged.

> **iterate** — The previous version made the item name too small. Keep the large damage control and undo. Revise the prototype with the same shelf data.

The revision should explain the failed assumption, show the change and let you repeat the original task. A request to critique only stays in chat. See [T3 Code delivery](guide.md#prototype-delivery-in-t3-code).

## 4. Resolve disagreement

> **panel** — Review instant adjustments versus manager approval. Give me the strongest objection to your recommendation from operations and accessibility.

A single assistant can work through both perspectives and label that method. If you want independent judgments, ask for independent reviewers. The host must support delegation and permit it. The playbook follows your provider and model preferences. Reviewers receive the same evidence without seeing one another's conclusions. If independent review is required but unavailable, expect the limitation to be disclosed.

A helpful panel might propose instant adjustments within a reversible limit. It should preserve the objection that reversal may be difficult to discover and identify what would make it withdraw the proposal. A panel cannot replace research with operators.

## 5. Check what happened

> **outcomes** — The pilot cut interrupted counts from 40 of 100 to 30 of 150. Wrong-item corrections rose from 1 to 5 per 100. Our ceiling is 2. A new warehouse joined during the pilot. Should we expand?

The interruption rate fell from 40% to 20%, a drop of 20 percentage points. Corrections crossed the agreed ceiling. A sensible next move is to pause expansion and separate the warehouses before attributing the improvement to the design. Ask to append the outcome if you want to retain the original expectation alongside the result.

## 6. Learn from corrections

> **reflect** — Review only the two excerpts below. Which correction recurs? Propose a project principle, include an exception and leave files unchanged.

Provide excerpts or explicitly scope access to selected conversations, a project and time window. The host determines which sources can be read. Past requests are evidence of preferences. They do not authorize actions today. Sensitive conversations should stay in an approved environment.

For example, repeated requests to preserve the active item might suggest a principle for dense lists. A single-item confirmation screen may be an exception. Only save the rule after deciding it belongs in the project. Ask for a [private replay case](evaluations.md#replay-a-correction-privately) to check whether a future version catches the issue on its own.
