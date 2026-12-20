# Product Mode documentation

[Open the guide](https://alexanderop.github.io/product-mode/). This Astro Starlight project is separate from the installable plugin.

From this directory, use Node 24 and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the printed URL at `/product-mode/`. To test the production search index, build the site and then run the preview.

```sh
pnpm check
pnpm build
pnpm preview
```

The build checks links, fragments, asset paths, search coverage and a prompt for every client for every skill. GitHub Actions builds pull requests and publishes the main branch to GitHub Pages.

## Change a page

- Edit guides and examples under `src/content/docs/`. Keep prompts usable without private data. Use the Prompt component for all client syntaxes.
- For a new skill, add a playbook page, a task in `choose.mdx` and a sidebar entry in `astro.config.mjs`.
- Edit principles, stress checks and memory in `../plugins/product-mode/`. Edit the evaluation and compatibility guides under `../docs/`. The `sync.ts` script copies those five references and the plugin icon before dev, check and build. Restart dev after changing the originals.
- When changing the interactive example, try both designs and undo at phone and desktop widths. Only the original should fill later Fridays. Switch client tabs and open a second guide to check that the choice persists. Search the production preview for “supervisor queue” and follow the decision guide link.

## Highlight a prompt

Use `<Prompt skill="explore" ask="Compare two options. Text only." />` in MDX. The component adds the selected client’s prefix and renders one message. The copy button preserves that message as a single line. Use the `terminal` prop for shell commands.

The [Shiki grammar](https://shiki.style/guide/load-lang) and the two color palettes live in [ec.config.mjs](./ec.config.mjs). The first token must contain the entire invocation. Keep new patterns specific so ordinary prose stays easy to read. After editing the grammar, restart Astro and check the installation, business case and prototype examples in both themes. The build compares every highlighted prompt with its copy button.

## Refresh the T3 Code screenshots

Use T3 Code’s `html_preview` on `public/examples/friday-shifts.html`. Capture just the inline prototype in both appearances. Save the PNGs as `src/assets/t3/<state>-<light|dark>.png`. Start each capture from a fresh page. For a scripted capture, append the button clicks after `restart()` in the preview input only.

| State | Width in pixels | Actions |
| --- | ---: | --- |
| selected | 728 | May 7 |
| saved | 728 | May 7 → Save May 7 only |
| protected | 728 | Add shift first → Add shift → May 14 |
| short | 390 | May 7 |
| compact | 390 | May 7 → 12 dates |

Check the descriptions in `src/components/T3Capture.astro` and the repository README. In the prototype guide, switch themes, visit each screenshot tab and open the full-size images. Repeat the same actions in the linked example.
