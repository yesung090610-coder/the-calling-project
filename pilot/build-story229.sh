#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
NODE_PATH="${NODE_PATH:-$PWD/node_modules}" "${ESBUILD:-esbuild}" pilot/storyApp229.js --bundle --minify --format=esm --outfile=web/storyViewport229.js
{ echo '/*'; cat pilot/THREE-LICENSE; echo '*/'; } >> web/storyViewport229.js
