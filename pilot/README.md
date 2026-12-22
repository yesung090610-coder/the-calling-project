# Eden 1-1 · 3D pilot

Open /eden184.html on the game server. This rehearsal owns its turn state in memory. It never calls the save API. The WebGL2 renderer and GLB load only on this page.

The shipped browser bundle includes Three.js 0.170.0 (MIT, THREE-LICENSE). To rebuild from the repository root, run:

    npm install --prefix /tmp/eden184 --no-save three@0.170.0 esbuild@0.25.12
    NODE_PATH=/tmp/eden184/node_modules ESBUILD=/tmp/eden184/node_modules/.bin/esbuild bash pilot/build.sh
    npm run build
    npm run validate

Run python3 pilot/test.py with Playwright and Chromium installed for a three-wave test. The Moses mesh and cast clips use the existing project asset (see NOTICES-MOSES-3D.md).

## v185 · Tree of Life

The environment uses the supplied six-cluster leaf sheet and a Meshy T3 Preview trunk generated from the supplied bare-tree drawing (task 01a29c45-2a58-7247-86e6-2b0f5ed4d2a8). The game copy retains the geometry and uses a JPEG base color in the GLB. The orchard shares that geometry. The renderer anchors leaf clusters and fruit to branch samples using a fixed seed. It removes the leaf sheet's white matte before building mipmaps. The terrace, river, cascade and fruit are procedural. The rehearsal keeps its original URL.
