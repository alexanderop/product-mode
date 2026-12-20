# Product Mode setup

These are terminal commands. Show only the rows needed for the named client. For a first install give both the catalog and plugin commands. For a missing command check the active client and profile first. A desktop app, T3 thread and terminal can use different environments.

| Action | Codex | Claude Code |
| --- | --- | --- |
| Check installation | `codex plugin list` | `claude plugin list` |
| Register catalog once | `codex plugin marketplace add alexanderop/product-mode` | `claude plugin marketplace add alexanderop/product-mode` |
| Install plugin | `codex plugin add product-mode@alexanderop-product-mode` | `claude plugin install product-mode@alexanderop-product-mode` |
| Refresh catalog | `codex plugin marketplace upgrade alexanderop-product-mode` | `claude plugin marketplace update alexanderop-product-mode` |
| Apply update | `codex plugin add product-mode@alexanderop-product-mode` | `claude plugin update product-mode@alexanderop-product-mode` |

After installing or updating, open a fresh chat in that profile and try `$product-mode:help` in Codex or `/product-mode:help` in Claude Code. If the client lacks plugin commands, check its version and plugin support. The marketplace is the public GitHub repository. There is no separate Product Mode service to configure.
