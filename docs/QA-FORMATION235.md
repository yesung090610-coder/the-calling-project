# v235 Official Eden formation correction

## Defect and repair
The v234 adapter initially moved only the actors' scene roots *after* the
original animation controllers had cached their immutable home poses. Samson,
David, Joshua and Aaron relocate to their captured home on idle, pose, finish,
reaction and/or cast planning, whereas Moses remains at the canonical slot.
For a non-default canonical order the two coordinate systems disagree. Two
different actor identities can occupy the same world-space point even though
their HP labels remain separated by the HUD algorithm.

The fix is made at the construction boundary of the original native battle:
the existing canonical slot-to-original five-position mapping is applied
before any rig mount, normalization, effect-origin or motion home is cached.
Previously unselected actors are still allocated distinct, unused original
slots for safe hidden rig initialization; they are not made visible or added to
the canonical party. The adapter remains the same authority for HP, legal
skills, stage state and rewards. It no longer relocates roots late during its
initial snapshot. The five original positions, native lens, terrain, model
assets, target rules and skill animation source are unchanged.

## Regression tools
- `python pilot/test-formationMatrix235.py`: actual main Story entry, iframe
  boot/authority, teamScene215 original render boundary and loaded production 3D
  geometry, all 120 full orders on both 1-1 and 1-10, mobile/landscape/desktop
  and 1291×894, 1× and 2×, all 30 nonempty partial subsets with sparse slot
  arrangements at both stages. Validates native root positions every render
  submission except the actor actively moving/casting, checks independent root
  allocation, exact canonical HP, every stage/wave and settlement. No real
  account or database accesses, and no real audio is played.
  The fast matrix samples 15 wall frames/s while the original playback code
  remains fixed simulation step 1/60, preserving contact/transition submissions.
- `FORMATION_QA235=1 LINE235='[13,5,28,26,4]' node pilot/test-officialBattleMatrix234.mjs 1291 1 1 auto`:
  full 60 Hz renderer boundary at the user-reported PC view, and the order
  associated with the reproduced overlap.
- `pilot/test-officialSafety234.mjs`, `pilot/test-officialSettlement234.mjs`,
  `scripts/test-eden-stages.cjs`, `scripts/test-cinematic231.mjs`: canonical
  progression/settlement and existing 2D unchanged; strictly synthetic state.
- `pilot/test-nativeJerichoFrames234.mjs` and `pilot/test-mobileScene229.mjs`:
  original geometry/camera/effects and original independent battle unchanged.
- `npm run build && npm run validate` and three entry/worker route regressions:
  exact release bundle and routes, 107 binary media immutable.
- Real-device GPU/FPS and audio playback are not claimed. Scene-boundary and
  offline posed-geometry tests are not a live browser screenshot. The managed
  browser has WebGL disabled.

## Independent visual gate (actual posed GLB triangles, CPU raster)
`FORMATION_CASES235=all FORMATION_SILHOUETTE235=1 FORMATION_EXPECT235=pass node pilot/test-officialFormation235.mjs 1291 894 1`
(and 320×568 1× / 390×844 2×) checks 120 full-order + 25 single-slot
+ 5 sparse mixed-party real mounts per viewport. Across all three, 450 real
mounts/2250 initial render submissions: zero misplaced roots, exact duplicate
roots, HP-label collisions or unselected actors. Raster uses actual skinned
body geometry, not bounding rectangles. 9,544,704 projected posed vertices at
each viewport, none outside. Minimum visible body area 91.48% / 91.73% /
91.60% respectively, retaining natural minor accessory/body perspective
occlusion from the approved camera. No layout/camera/asset reduction.

`FORMATION_CASES235='[[13,5,28,26,4]]' FORMATION_ACTION235=1 FORMATION_EXPECT235=pass node pilot/test-officialFormation235.mjs 1291 894 1`
runs the capture-like arrangement through the actual native Story authority
and 22 native actions. Original v234: 3462 misplaced frames among 3463 render
submissions, 2654 frames with duplicate world roots. v235: 0/0, zero hidden
member/HP-label faults. In the equivalent fifth-turn offline color-coded
mesh raster, v234 gives Moses 78% / Samson 33% visible, v235 all five
100%. The comparison depicts only actual geometry, not a screenshot from the
game or a live GPU test.

## Completed matrix results
- 300/300 actual Story battles (120/120 full orders at each of 1-1 and 1-10,
  30 partial subsets at each); 240/240 full-order wins, total 290 wins / 10
  legitimate partial-party losses.
- 4790 committed canonical actions, 171374 submitted frames, 666480
  non-casting-actor home assertions; zero drift (<0.0000001 m threshold).
  Minimum stationary root clearance 1.360037 m. Each winning stage 1-10
  first clear awards precisely the old +25 G/+50 XP/+20 Words; other rows
  do not award new currency. Save calls exactly one per win, zero per loss.
- Full-rate 1291×894 on the capture-like order: 1× 1-1 2777 frames and 12174
  assertions; 2× 1-10 1994 frames and 8817 assertions. All 17 skills forced
  on a different full order or sparse solo Aaron; each uses the native cast
  and exact original contact/duration/audio request path.
- The independent action gate also checked 166 actions / 20295 render
  submissions in the PC, 320px and 390px views, without a position, duplicate,
  HP-label or hidden roster fault.
- Original independent 390px final-stage 2× simulation hash
  `8bf8f7aba01b991590798e0f4430476a0414d516db8c4eebca75a6b1345abeae`
  exactly matches v234; Jericho original 159 parts, 22 dust / 36 debris,
  camera/fog and existing sound requests unchanged, including solo.
