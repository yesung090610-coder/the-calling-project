#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
NODE_PATH="${NODE_PATH:-$PWD/node_modules}" "${ESBUILD:-esbuild}" pilot/companionViewer230.js --bundle --minify --format=esm --outfile=web/companionViewer230.js
{ echo "/*"; cat pilot/THREE-LICENSE; echo "*/"; } >> web/companionViewer230.js
sed -i 's/[[:blank:]]*$//' web/companionViewer230.js
