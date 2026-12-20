# One plugin, three clients

Product Mode ships one set of instructions. Install it once in each client you use. Open a fresh interactive session in the installed profile and use Start for any product request. Add your goal in ordinary language and let Product Mode choose the playbooks.

| Client | Start the work | Optional guidance |
| --- | --- | --- |
| Codex | `$product-mode:start` | `$product-mode:help` |
| Claude Code | `/product-mode:start` | `/product-mode:help` |
| GitHub Copilot CLI | `/product-mode:start` | `/product-mode:help` |

For example, append “Where might a new buyer get stuck in this screenshot? Review only.” to Start. Use Help when you want a suggested prompt before doing the work. In Copilot use the full command inside the interactive chat. The built-in `/help` belongs to Copilot.

The clients provide model access, file permissions, browsing and optional tools. These can differ even when the skill files match. A T3 Code prototype needs the [host's HTML tools](https://alexanderop.github.io/product-mode/guides/prototype/). To carry a decision across clients, save the project note and open the same workspace in the other client. Installation does not transfer chat history.

## What is shared

The [Agent Skills format](https://agentskills.io/specification) defines how to write each skill. The [Agent Plugins standard](https://agent-plugins.org/) defines how to bundle them. Product Mode uses the v1.0.0 root manifest and a `skills/<name>/SKILL.md` folder for each skill under `plugins/product-mode/`.

- [Codex](https://developers.openai.com/plugins/build/plugins) uses the portable manifest and the repository's `.agents/plugins/marketplace.json` catalog.
- [GitHub Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference) uses that same portable manifest and accepts the `.claude-plugin/marketplace.json` catalog.
- [Claude Code](https://code.claude.com/docs/en/plugins-reference) uses that second catalog and a matching `.claude-plugin/plugin.json` inside the package.

No client needs a separate copy of the playbooks. Help is deliberately explicit. Its Claude Code and Copilot frontmatter includes `disable-model-invocation`. Codex has a separate `agents/openai.yaml` policy. A validator restricted to the base Agent Skills fields can flag that extra frontmatter key. Verify behavior in the target clients.

## Maintain the package

1. Edit each skill once in the shared directory. Keep any files it reads inside the plugin. Link to them relative to its own skill file.
2. For a release, edit the version in [the portable manifest](../plugins/product-mode/plugin.json). For command changes, edit [the client command table](../scripts/clients.ts). It drives the documentation tabs and the setup instructions that ship with Help.
3. From the repository root, synchronize and check the package with Node 24 or newer.

```sh
node scripts/sync.ts
node scripts/check.ts
node scripts/check-copilot.ts
```

The first command updates Claude's compatibility manifest, its catalog description and Help's setup reference. Commit those files alongside the source change. CI repeats generation and fails on drift. The Copilot check requires the CLI. It uses a temporary profile and checks discovery without sending a model prompt.

Follow the [evaluation guide](evaluations.md) for client validation and live checks. After publishing, run `node scripts/check-copilot.ts --github` to compare the marketplace install with the checkout.
