# Browser-only layout fixtures (local QA, not a live battle route)
The static QA adapter exercises the shipped HTML/CSS and actual HUD modules in
a managed temporary browser, with synthetic HUD state/rectangles; it is not
an original WebGL renderer or saved game. Do not publish these fixtures or
embed them in the actual app. To reproduce, serve the contents of
web/eden184.html with its module scripts removed from a documented local-only
static Sites preview, load the unmodified source modules used by qa239.js,
and use matrix.html for viewports. The snapshot scripts probe the exact
native W1 turn 4 projected hit areas by document.elementFromPoint; real
native simulation data is from test-mobilePerformance239.mjs.
