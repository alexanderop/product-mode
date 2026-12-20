<img src="plugins/product-mode/.claude-plugin/icon.png" width="72" alt="">

# Product Mode

[Documentation](https://alexanderop.github.io/product-mode/) · [Five minutes in T3 Code](https://alexanderop.github.io/product-mode/guides/tour/) · [Interactive UX walkthrough](https://alexanderop.github.io/product-mode/first-review/) · [How Start works](https://alexanderop.github.io/product-mode/playbooks/start/) · [Markdown guides for agents](https://alexanderop.github.io/product-mode/llms.txt)

A product discovery and UX plugin for **Codex**, **Claude Code** and **GitHub Copilot CLI**. **You only need to remember Start.** Describe what you want in your own words. Product Mode picks the playbook, combines several when needed and does the work.

- **Codex** — `$product-mode:start`
- **Claude Code and GitHub Copilot CLI** — `/product-mode:start`

Add your question to the command or send it alone and answer the first question. For example:

> Our shift planner labels every blank Friday “Day off”. The only way to add a shift is to change the weekly schedule. What should we fix first?

A useful review distinguishes an **open day** from **deliberate time off**. It then asks whether a one-off shift changes next Friday. That business rule matters more than the color of the calendar.

Continue in the same chat with “Show me two ways to fix it” and then “Let me try the second one.” Product Mode can move from a review to alternatives to a prototype without asking you to pick a skill.

Follow [From idea to ticket](https://alexanderop.github.io/product-mode/roadmap/) to see how a customer complaint becomes a requirement, a tested design and a [ticket with acceptance criteria](https://alexanderop.github.io/product-mode/roadmap/#ticket). Each stage includes a prompt you can adapt to your own project.

**Already have a ticket?** Paste it with the agreed rules and ask Start “Is this ready for development?” [Try a changing recipient list](https://alexanderop.github.io/product-mode/guides/handoff/) to see how one decision changes a review. For a correction, explain what changed in the same chat. Product Mode should flag affected checks and keep tentative ideas out of the agreed scope.

[Compare Product Mode with other tools](https://alexanderop.github.io/product-mode/compare/) for a quick review, a discovery workshop, a prototype or a backlog of user stories.

## Install from GitHub

Use a current CLI with plugin support. Pick one client. Both commands in each block run in your terminal.

### Codex

```sh
codex plugin marketplace add alexanderop/product-mode
codex plugin add product-mode@alexanderop-product-mode
```

Open a **new session** and try this prompt.

```text
$product-mode:start Review our shift planner. A blank Friday says “Day off”.
Adding a shift changes every Friday. What should we fix first? Review only.
```

### Claude Code

```sh
claude plugin marketplace add alexanderop/product-mode
claude plugin install product-mode@alexanderop-product-mode
```

Start a **new session** and try this prompt.

```text
/product-mode:start Should our dispatch team pay $400 a month for automatic
summaries? We handle 1,200 jobs a month and corrections take time.
```

### GitHub Copilot CLI

```sh
copilot plugin marketplace add alexanderop/product-mode
copilot plugin install product-mode@alexanderop-product-mode
```

Start `copilot` and type this **inside the interactive chat**.

```text
/product-mode:start Where might a first-time buyer get stuck in this checkout screenshot? Review only.
```

Use the full `/product-mode:start` command in chat. Plain mentions of Product Mode depend on the client’s automatic skill selection.

This GitHub repository is the marketplace. No separate subscription to Product Mode, API key, MCP server or build step is required. Model access and any browsing or preview tools come from your client. The plugin works in an empty folder.

## Ask for help

Use [Help](https://alexanderop.github.io/product-mode/playbooks/help/) to find the right playbook, draft a prompt, or troubleshoot setup. Type `$product-mode:help` in Codex or `/product-mode:help` in Claude Code or GitHub Copilot CLI for a short menu. You can also ask directly.

```text
$product-mode:help I have a screenshot of a confusing checkout.
How do I get a critique without asking for a redesign?
```

Expect a copyable prompt and a link to the guide. You decide when to send it. Use [Start](https://alexanderop.github.io/product-mode/playbooks/start/) when you want the agent to do the work.

## Try a prototype in T3 Code

When T3 Code provides its HTML tools, Product Mode uses them automatically for requested mockups. Try this in a T3 Code thread with the plugin enabled.

```text
$product-mode:start Let me try adding one Friday shift without changing
the weekly schedule. Prototype it here in chat, with an undo action.
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/src/assets/t3/selected-dark.png">
  <img width="728" src="site/src/assets/t3/selected-light.png" alt="T3 Code inline prototype with May 7 selected. The save button names the date and the weekly template stays unchanged.">
</picture>

[Try the Friday shift prototype](https://alexanderop.github.io/product-mode/examples/friday-shifts.html) · [See the T3 Code walkthrough](https://alexanderop.github.io/product-mode/guides/prototype/)

In Claude Code or GitHub Copilot CLI use `/product-mode:start`. Say **“standalone HTML file”** to take the prototype elsewhere or **“text only”** for a storyboard. [Choose a default for your project](docs/guide.md#prototype-delivery-in-t3-code).

## Start and the fifteen playbooks

Every question below works with `start`. If you want a specific playbook, replace `start` with its name, for example `$product-mode:ux-review` or `/product-mode:ux-review`.

| Playbook | Try asking |
|---|---|
| [strategy](plugins/product-mode/skills/strategy/SKILL.md) | Which audience should we serve first? What would make them switch? |
| [experiment](plugins/product-mode/skills/experiment/SKILL.md) | Design the smallest test of this assumption. When should we stop? |
| [requirements-review](plugins/product-mode/skills/requirements-review/SKILL.md) | Is this ticket ready for development? Show the gaps and a check for each. |
| [understand](plugins/product-mode/skills/understand/SKILL.md) | Map the existing product from these walkthroughs. Which rules are still uncertain? |
| [opportunities](plugins/product-mode/skills/opportunities/SKILL.md) | What are we missing? Prioritize three improvements and explain what can wait. |
| [discovery](plugins/product-mode/skills/discovery/SKILL.md) | Where does this process waste time? Would a change to the approval rule pay off? |
| [market](plugins/product-mode/skills/market/SKILL.md) | How do other products let people undo a bulk change? Give me sourced examples only. |
| [user-research](plugins/product-mode/skills/user-research/SKILL.md) | These interviews disagree. What can we conclude and what should we observe next? |
| [ux-review](plugins/product-mode/skills/ux-review/SKILL.md) | Walk through this checkout as a returning customer who needs to fix a mistake. |
| [explore](plugins/product-mode/skills/explore/SKILL.md) | Prototype two ways to move a shift. Let me try both with the same sample week. |
| [iterate](plugins/product-mode/skills/iterate/SKILL.md) | The last version still feels crowded. Revise it while keeping undo visible. |
| [panel](plugins/product-mode/skills/panel/SKILL.md) | Challenge this choice from product, operations and accessibility perspectives. |
| [brief](plugins/product-mode/skills/brief/SKILL.md) | Turn the chosen flow into a brief. Preserve the exceptions and flag open decisions. |
| [outcomes](plugins/product-mode/skills/outcomes/SKILL.md) | Did the pilot work? Look at the complaint rate before we expand. |
| [reflect](plugins/product-mode/skills/reflect/SKILL.md) | What corrections recur in these selected design conversations? Propose a project rule. |

Steer with [13 named principles](plugins/product-mode/principles.md). Try **“Stress the Design”** to see how a layout behaves beyond the ideal example. A good review of a three-item row asks what happens when there are eight. A prototype can let you switch between both states.

Product Mode answers in chat by default. Ask it to save a decision when you want [project memory](plugins/product-mode/memory.md). It can create a disposable prototype when requested. A generated review is a hypothesis until real people use the design. These are instructions to your agent, not a permission boundary.

Reflection is opt-in. You choose the conversations. The panel can use independent reviewers when requested, permitted and supported. Otherwise it labels a single assistant's analysis. [See the workflows and privacy boundaries](docs/workflows.md).

## Learn more

- [A worked example, scope and troubleshooting](docs/guide.md)
- [How the router chooses a playbook](plugins/product-mode/skills/start/SKILL.md)
- [Behavioral evaluations and local development](docs/evaluations.md)
- [How one plugin supports three clients](docs/compatibility.md)
- [Run and contribute to the Starlight site](site/README.md)

Inspired by Lauren Tan's [PStack](https://github.com/cursor/plugins/blob/main/pstack/README.md), especially its playbooks, named principles and evaluation discipline. Product Mode is an independent project with original product and UX instructions. It runs without PStack.

[MIT license](LICENSE)
