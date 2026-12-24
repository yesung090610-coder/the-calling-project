#!/usr/bin/env bash
set -euo pipefail

project_root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
dist_root="$project_root/dist"

rm -rf "$dist_root"
mkdir -p "$dist_root/server" "$dist_root/.openai"
cp "$project_root/worker/index.js" "$dist_root/server/index.js"
# Local builds never require a live project ID.
if [ -f "$project_root/.openai/hosting.json" ]; then
  cp "$project_root/.openai/hosting.json" "$dist_root/.openai/hosting.json"
else
  printf '{}\n' > "$dist_root/.openai/hosting.json"
fi

echo "Built $dist_root"
cd "$project_root"
node scripts/build-edenStoryKernel229.mjs
node scripts/embed.mjs
