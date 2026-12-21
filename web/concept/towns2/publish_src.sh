#!/bin/sh
# Copy generated town page sources to the web-towns branch worktree, commit and push; prints the commit for abjTW.go.
# Usage: publish_src.sh <worktree> <msg> slug...
W="$1"; M="$2"; shift 2; D="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$W/web/concept/towns2"
for s in "$@"; do cp "$D/$s.html" "$W/web/concept/towns2/$s.html"; done
cd "$W" && git add -A && git commit -qm "$M" && git push -q origin web-towns && git rev-parse HEAD
