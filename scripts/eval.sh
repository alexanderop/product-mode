#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
root=$PWD
suite=evals
if [ "${1:-}" = "--private" ]; then
  suite=.product/evals
  shift
fi
for flag in "$@"; do
  case "$flag" in
    --publish-report|--eval-dir|--eval-dir=*|--output-dir|--output-dir=*)
      echo "This runner keeps reports local and selects its own directories." >&2
      exit 2 ;;
  esac
done
work=$(mktemp -d "${TMPDIR:-/tmp}/product-mode.XXXXXXXX")
trap 'rm -rf "$work"' EXIT
cp -R plugins/product-mode "$work/kit"
mkdir "$work/kit/evals"
for dir in "$suite"/*; do
  [ -f "$dir/prompt.md" ] || continue
  dest="$work/kit/evals/$(basename "$dir")"
  mkdir -p "$dest/graders"
  cp "$dir/prompt.md" "$dest/"
  cp "$dir"/graders/*.md "$dest/graders/"
done
[ -n "$(ls -A "$work/kit/evals")" ] || { echo "No cases in $suite" >&2; exit 1; }
if [ "${1:-}" = "--list" ]; then
  ls -1 "$work/kit/evals"
  exit 0
fi
results="$root/$suite/results/$(basename "$work")"
mkdir -p "$results"
echo "Local results in $results"
cd "$work/kit"
claude plugin eval . --no-publish --output-dir "$results" "$@"
