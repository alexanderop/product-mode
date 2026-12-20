#!/bin/sh
# Exercise real explicit invocations. Each client uses its own model quota.
set -eu
cd "$(dirname "$0")/.."
work=$(mktemp -d "${TMPDIR:-/tmp}/product-mode-help.XXXXXXXX")
echo "Local test evidence in $work"
prompt='Our checkout is confusing. Which skill should I use for a critique only, without a prototype?'
case "${1:-}" in
  claude)
    cp -R plugins/product-mode "$work/kit"
    cd "$work"
    claude -p --plugin-dir "$work/kit" --no-session-persistence \
      --tools "Read,Glob,Grep,Skill" --allowedTools "Read,Glob,Grep" \
      --verbose --output-format stream-json -- "/product-mode:help $prompt" \
      </dev/null >session.jsonl
    ;;
  codex)
    cd "$work"
    codex exec --ephemeral --sandbox read-only --skip-git-repo-check --json \
      -o answer.md "\$product-mode:help $prompt" </dev/null >session.jsonl
    ;;
  *) echo "Usage: sh scripts/smoke-help.sh claude|codex" >&2; exit 2 ;;
esac
node --input-type=module - "$1" <<'JS'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const claude = process.argv[2] === 'claude'
const events = readFileSync('session.jsonl', 'utf8').trim().split('\n').map(line => JSON.parse(line))
const answer = claude ? events.find(e => e.type === 'result')?.result : readFileSync('answer.md', 'utf8')
console.log(answer)
const blocks = [...answer.matchAll(/```[^\n]*\n([\s\S]*?)```/g)]
assert.equal(blocks.length, 1, 'Expected one copyable prompt')
const prompt = blocks[0][1].trim()
assert.ok(prompt.startsWith((claude ? '/' : '$') + 'product-mode:ux-review'), 'Missing client-specific review command')
assert.match(prompt, /checkout/i, 'Missing the actual task')
assert.match(prompt, /prototype|critique only|review only|text only/i, 'Check the review-only constraint')
assert.ok(answer.includes('https://alexanderop.github.io/product-mode/playbooks/ux-review/'), 'Missing public review guide')
if (claude) {
  const calls = events.filter(e => e.type === 'assistant').flatMap(e => e.message.content).filter(c => c.type === 'tool_use')
  assert.ok(calls.every(c => ['Read', 'Glob', 'Grep'].includes(c.name)), 'Expected only documentation reads')
  assert.ok(calls.some(c => c.input.file_path?.endsWith('/ux-review/SKILL.md')), 'Missing playbook lookup')
} else {
  const outputs = events.filter(e => e.type === 'item.completed' && e.item.type === 'command_execution')
  assert.ok(outputs.some(e => e.item.aggregated_output?.includes('name: ux-review')), 'Check playbook lookup in the trace')
}
console.log('Inspect the trace for Help activation and confirm the answer stops before a critique.')
JS
