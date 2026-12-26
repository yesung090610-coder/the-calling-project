# v233 Story 3D canvas visibility regression

The user's Windows capture showed a completely flat gray-green field and live HP/nameplates, moves and damage numbers. This precisely matches the field's CSS background (#9da68b), not the Three scene background (#c0dfeb). In main index.html the legacy lobby sets every canvas to z-index:-2, object-fit:cover, object-position:66% center, image-rendering:pixelated. The Story field had no stacking context; its canvas painted behind the field background. CPU and worker tests passed, and the scene could submit geometry, while the browser compositor hid the entire framebuffer. Earlier synthetic preview omitted the game's global styles.

v233 corrects only the Story canvas CSS: isolate the field; plane 0 for rendered canvas, plane 1 for labels, plane 2 for loading/failure. Use fill/center and automatic image sampling (precise canvas/HUD alignment and no legacy sky pixelation). Existing pointer target and loading semantics unchanged. Bump the Story entry and CSS request to v233; reuse exact v232 JS renderer, worker, rules and all media. Standalone eden184.html has its own styles, no inherited main canvas z-index, and remains v232. Companion showroom already creates its own isolated stacking context, unlike the prior Story field; not changed.

## Real browser compositing verification
scripts/make-story-composite233.py builds a DB-free fixture with all **85 main linked styles** plus actual inline styles and the exact Story modal/field markup extracted from the production modules. Paint a two-color probe into a genuine browser 2D canvas to test composition independently of GL availability. Managed Chrome screenshot:
- v232: flat #9da68b background and HP overlay only; probe completely hidden; hit target at 25% field X was DIV.svField229, computed canvas z=-2, field isolation auto.
- v233: both colored raster regions visibly displayed, same HP overlay on top; target CANVAS, z=0, isolation isolate, fit fill, image-rendering auto. Result survives widths 320, 390 and 1247 (field 288×293, 358×569, and 1112×580 respectively).
This proves the browser compositing defect and its correction, not WebGL output quality. It does not claim GPU-rendered 3D pixels or physical device FPS. The fixture also supports launching the actual production Story entry with its real code and all main CSS in a DB-free, audio-disabled synthetic save. See v232 tests for real-rig geometry, story worker and render-submission verification.

No data, rewards, media, account state or combat rule changes.
