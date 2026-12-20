#!/bin/sh
# A live, explicitly invoked exercise of the installed plugin. Uses model quota.
set -eu
work=$(mktemp -d "${TMPDIR:-/tmp}/shift-planner.XXXXXXXX")
cd "$work"
echo "Local session trace and answer in $work"
codex exec --ephemeral --sandbox read-only --skip-git-repo-check --json \
  -o "$work/answer.md" \
  '$product-mode:start Give me a short UX review of our shift planner. An empty Friday says “Day off”. Adding a shift means editing the weekly template. What should we change and why? Review only.' \
  > "$work/session.jsonl"
test -s "$work/answer.md"
cat "$work/answer.md"
printf '\nInspect tool calls in session.jsonl and review the answer against docs/evaluations.md.\n'
