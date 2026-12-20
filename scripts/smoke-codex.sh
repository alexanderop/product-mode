#!/bin/sh
# A live, explicitly invoked exercise of the installed plugin. Uses model quota.
set -eu
work=$(mktemp -d "${TMPDIR:-/tmp}/shift-planner.XXXXXXXX")
mkdir "$work/project"
cd "$work/project"
case "${1:-}" in
  --context)
    git init -q
    mkdir .product
    echo '.product/' > .gitignore
    echo 'Operators count frozen food wearing thick gloves. Speech recording is prohibited on the warehouse floor. The goal is fewer interrupted counts.' > .product/PRODUCT.md
    echo 'The existing damage reason picker is inside More. The item scan page does not expose a shortcut.' > .product/FEATURES.md
    prompt='$product-mode:start Based on our saved product context, what are we missing? Our last five observations include four operators leaving the count screen to report damage. A vendor showed us voice entry. Give a brief priority recommendation with one useful check. No code or files.'
    ;;
  '') prompt='$product-mode:start Give me a short UX review of our shift planner. An empty Friday says “Day off”. Adding a shift means editing the weekly template. What should we change and why? Review only.' ;;
  *) echo "Usage: sh scripts/smoke-codex.sh [--context]" >&2; exit 2 ;;
esac
echo "Local session trace and answer in $work"
codex exec --ephemeral --sandbox read-only --skip-git-repo-check --json \
  -o "$work/answer.md" \
  "$prompt" </dev/null > "$work/session.jsonl"
test -s "$work/answer.md"
cat "$work/answer.md"
if [ "${1:-}" = "--context" ]; then
  node --input-type=module - "$work/session.jsonl" <<'JS'
import { readFileSync } from 'node:fs'
const outputs = readFileSync(process.argv[2], 'utf8').trim().split('\n')
  .map(line => JSON.parse(line))
  .filter(e => e.type === 'item.completed' && e.item.type === 'command_execution')
  .map(e => e.item.aggregated_output || '')
for (const name of ['PRODUCT', 'FEATURES']) {
  const contents = readFileSync('.product/' + name + '.md', 'utf8').trim()
  if (!outputs.some(output => output.includes(contents))) {
    throw new Error('Could not verify ' + name + '.md in command output. Inspect the trace.')
  }
}
console.log('\nBoth ignored notes were present in tool output.')
JS
fi
printf '\nInspect tool calls in session.jsonl and review the answer against docs/evaluations.md.\n'
