#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
NODE_PATH="${NODE_PATH:-$PWD/node_modules}" "${ESBUILD:-esbuild}" pilot/eden.js --bundle --minify --format=esm --outfile=web/eden184.js
{ echo "/*"; cat pilot/THREE-LICENSE; echo "*/"; } >> web/eden184.js
sed -i 's/[[:blank:]]*$//' web/eden184.js
