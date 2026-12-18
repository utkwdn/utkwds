#!/bin/bash
set -euo pipefail

# Don't store client error logs at BrowserStack.
export PERCY_CLIENT_ERROR_LOGS=false

# PR previews: the PR's head branch (TUGBOAT_GITHUB_HEAD is only set on PRs).
# Branch previews, e.g. the development base preview: the branch itself.
export PERCY_BRANCH="${TUGBOAT_GITHUB_HEAD:-$TUGBOAT_PREVIEW_REF}"
# PR previews: the branch the PR targets. Branch previews: development.
export PERCY_TARGET_BRANCH="${TUGBOAT_GITHUB_BASE:-development}"

# Pinned to the version in package.json. npx fetches it on demand, so
# node_modules can be deleted at the end of the build phase.
npx -y @percy/cli@1.33.1 snapshot snapshots.js
