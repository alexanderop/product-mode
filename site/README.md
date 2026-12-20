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
