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

The build checks links, fragments, asset paths, search coverage and the text of every prompt in the UI and Markdown exports. GitHub Actions builds pull requests and publishes the main branch to GitHub Pages.

## Change a page

- Edit guides and examples under `src/content/docs/`. Keep prompts usable without private data. Use one Prompt component per example. Only terminal commands need client tabs.
- For a new skill, add a playbook page, a task in `choose.mdx` and a sidebar entry in `astro.config.mjs`.
- Edit principles, stress checks and memory in `../plugins/product-mode/`. Edit the evaluation and compatibility guides under `../docs/`. The `sync.ts` script copies those five references and the plugin icon before dev, check and build. Restart dev after changing the originals.
- When changing the interactive example, try both designs and undo at phone and desktop widths. Only the original should fill later Fridays. Switch clients on Install and check that a second guide copies the correct prefix. Search the production preview for “supervisor queue” and follow the decision guide link.

## Highlight a prompt

Use `<Prompt skill="start" ask="Compare two options. Text only." />` in MDX. Each chat prompt renders once. The command starts with `$` by default and changes to `/` when the reader selects Claude Code or Copilot CLI on Install. The copy button preserves that message as a single line. Use the `terminal` prop for shell commands.

The [Shiki grammar](https://shiki.style/guide/load-lang) and the two color palettes live in [ec.config.mjs](./ec.config.mjs). The first token must contain the entire invocation. Keep new patterns specific so ordinary prose stays easy to read. After editing the grammar, restart Astro and check the installation, business case and prototype examples in both themes. The build compares every highlighted prompt with its copy button.

Use Start in all task examples. Keep specialist commands as optional shortcuts at the end of each playbook. The Help page shows how to ask for a direct command.

## Maintain the interactive guides

- Edit the stages and example ticket in `src/roadmap.ts`. The homepage, [roadmap](https://alexanderop.github.io/product-mode/roadmap/) and Markdown export share this content. Keep stage IDs stable so saved links still work. Check that **Copy ticket** gives you the title, agreed behavior, checklist and exclusions without the surrounding guide.
- The homepage and first review share the opening prompt in `src/examples.ts`. Check the four steps with the keyboard. In the first step, all three Fridays change. In Try it, only May 7 changes, undo reopens it and May 14 stays protected.
- The prototype guide embeds the standalone example from `public/examples/`. Test both workflows, the protected date and switching between three and twelve dates at phone width.
- For the handoff guide, select all 342 as an admin and add a match. Verify the undecided pause, a fixed list of 342 and a fresh selection of 343. Switch to a manager and verify only the page of 25 is available. Check the copied draft, reset and the Markdown fallback.
- In the business case, check 600, 800 and 1,200 uses. The differences should be −$100, $0 and +$200. In the pilot example, verify that two corrections pass the limit and three pause expansion.

## Maintain the agent guides

[llms.txt](https://alexanderop.github.io/product-mode/llms.txt) indexes the Markdown files at `markdown/<slug>.md`. The homepage uses `markdown/index.md`. The endpoints read the public Astro docs collection. For a new interactive component, add a text equivalent in `src/markdown.ts` so the result remains understandable without JavaScript.

Use **Copy for agent** to copy the guide with its chat examples adjusted for the client chosen during installation. The smaller copy button on each prompt still copies just the message. Check the pasted command in an empty editor before sending it to a model.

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

## Refresh the walkthrough

The homepage loads a WebP still from a recorded T3 Code session. The video uses fictional data and Qwen3 speech synthesis. Keep raw recordings and session data outside the repository.

When replacing the clip, update the MP4, WebP and English captions in `public/media/`, the chapter times in `src/components/Tour.astro` and the transcript and prompts in `src/content/docs/guides/tour.mdx`. Export H.264 and AAC with the MP4 metadata at the front for streaming. Check duration and chapters with `ffprobe -hide_banner public/media/product-mode.mp4`.

Test the homepage at phone and desktop widths. Check that the MP4 loads on demand, chapter selection seeks, Escape pauses the video and the poster links directly to the MP4 with JavaScript off.
