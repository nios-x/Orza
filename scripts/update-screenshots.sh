#!/usr/bin/env bash
# Regenerates the Linux screenshot baselines in tests/__screenshots__ inside
# the same Playwright image CI uses, so fonts and rendering match exactly.
# Needs Docker. Usage: pnpm test:screenshots:update
set -euo pipefail

cd "$(dirname "$0")/.."
# A native path (C:/...) on Windows, so Node and Docker Desktop both accept it.
root="$(pwd -W 2>/dev/null || pwd)"
version="$(node -p "require('./node_modules/@playwright/test/package.json').version")"
pnpm_version="$(node -p "require('./package.json').packageManager.split('@')[1]")"
image="mcr.microsoft.com/playwright:v${version}-noble"

mkdir -p tests/__screenshots__

# MSYS_NO_PATHCONV stops Git Bash on Windows from rewriting the container paths.
MSYS_NO_PATHCONV=1 docker run --rm --ipc=host \
  -v "$root:/src:ro" \
  -v "$root/tests/__screenshots__:/out" \
  "$image" bash -c '
    set -euo pipefail
    mkdir /app
    cd /src
    tar -c --exclude=./node_modules --exclude=./.next --exclude=./.git --exclude=./test-results . | tar -x -C /app
    cd /app
    npm install -g pnpm@'"$pnpm_version"' > /dev/null
    pnpm install --frozen-lockfile > /dev/null
    pnpm build
    rm -rf tests/__screenshots__/*
    pnpm exec playwright test tests/visual.spec.ts --update-snapshots=all --reporter=line
    rm -rf /out/*
    cp -r tests/__screenshots__/. /out/
  '

echo "Updated $(ls tests/__screenshots__ | wc -l) baselines in tests/__screenshots__"
