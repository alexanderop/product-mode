#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
root=$PWD
work=$(mktemp -d "${TMPDIR:-/tmp}/product-mode.XXXXXXXX")
trap 'rm -rf "$work"' EXIT
cp -R plugins/product-mode "$work/kit"
mkdir "$work/kit/evals"
for dir in evals/*; do
  [ -f "$dir/prompt.md" ] || continue
  cp -R "$dir" "$work/kit/evals/"
done
results="$root/evals/results/$(basename "$work")"
mkdir -p "$results"
echo "Local results in $results"
cd "$work/kit"
claude plugin eval . --no-publish --output-dir "$results" "$@"
