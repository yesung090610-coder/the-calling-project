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


## v190 · Wind and Red Sea

The Eden 3D trial has reusable mesh-only spell effects. Wind gathers on the cast
prop and keeps its original .68-second flight and .93-second damage beat. Red
Sea places the staff on the ground at .59 seconds, then raises both banks
before leaving splash at the unchanged 1.22-second area hit. The result does
not change hail, targets, values, turn count, camera controls, the old game, or
progression. Under 641 CSS px on either screen axis, the particle pool uses 36
rather than 56 slots. Only spell effects are counted in that budget.

With the existing npm packages in node_modules, use
`node pilot/test-spells190.mjs` to exercise desktop, 390px and 360px widths and
compare the actual battle logic per tick to v189. This is a deterministic Three scene and GLB
timing check, not a live WebGL screenshot or device FPS measurement.


## v191 · The staff becomes a snake

The isolated trial adds **뱀**, a single-target skill that deals 18 at the bite
and 2 poison damage at the end of each of the next three player turns.
Reapplying refreshes duration rather than stacking. The original staff clip
controls the release (.43s), floor (.84s), bite (1.58s) and pickup. The single
held prop briefly hands off to a 48-ring articulated olive/ivory snake mesh
with gold diamonds. A ray anchors the upper jaw to the selected enemy's
actual mesh. The art stays procedural, uses no additional downloads and
does not change the three earlier spells or the main RPG.

Run `node pilot/test-staff-snake191.mjs` with the pinned dependencies to check
desktop, 390px and 360px parity, cast timing, contact, poison and cleanup.

## v195 candidate · Fiery hail line strike and larger Red Sea

The pilot hail now sends four stones on compact screens and six on desktop,
each with a fire trail, before the existing impact beat. It strikes every
living enemy in the selected row for 30 total damage, split across the row
(the selected target receives any remainder). The 1.69-second hit and
two-turn cooldown stay fixed.

Red Sea raises taller, thicker banks with a clearer running foam crest and a
higher impact spray. Its existing 1.22-second hit and 20 damage per living
enemy are unchanged. The effect pool stays instanced and uses no added assets.

Run `node pilot/test-hail192.mjs`, `node pilot/test-hail-area195.mjs`,
`node pilot/test-spells190.mjs`, `node pilot/test-enemy-motion194.mjs` and
`node pilot/test-staff-snake191.mjs` for volley, row isolation, damage split,
mobile viewport, combat parity and timing checks. This is a local candidate on
`codex/v195-skill-impact`; it has not been deployed, and physical-device FPS
has not been measured.

## v196 candidate · Cinematic hail and Red Sea impact

Hailstones are aimed across the selected living row rather than clustered only
over the selected enemy. Their shared impact opens a wider fire-and-ice shock
ring with fragments radiating around each target. Red Sea raises taller,
farther-reaching walls with a wider passage and higher impact spray; the camera
pulls back slightly and both large hits add a brief, motion-preference-aware
shake. Damage, hit frames, turns and cooldowns remain unchanged.

Run `node pilot/test-hail192.mjs`, `node pilot/test-hail-area195.mjs`,
`node pilot/test-spells190.mjs`, `node pilot/test-enemy-motion194.mjs` and
`node pilot/test-staff-snake191.mjs`, plus `node --check` on the updated pilot
sources. The build remains isolated on `codex/v196-cinematic-spells`; the
physical-device FPS and deployed page still require verification.

## v197 candidate · Traveling gust vortex

The existing single-target Gust now reads as a broader, brighter helical
vortex that grows as it travels from Moses' staff toward the selected enemy.
Its animated filaments and impact ring remain presentation-only: the 14 damage,
.93-second hit beat, turn order and cooldown are unchanged.

Run `node pilot/test-gust-vortex197.mjs` together with the existing pilot
regression tests. This remains a local pilot candidate; do not publish before
the planned v200 review.

## v198 candidate · Faceted ice and living fire

Hailstones now use denser, irregular crystal facets with a glossy clearcoat and
procedural inner veins. Their fire trails use smoother cones with animated
flicker, a brighter hot core and tapered fade. The selected-row volley, 30
total damage, 1.69-second hit and two-turn cooldown are unchanged.

Run `node pilot/test-hail-v198.mjs` with `node pilot/test-hail192.mjs` and
`node pilot/test-hail-area195.mjs`. This remains a local pilot candidate; do not
publish before the planned v200 review. The desktop preview and cast produced no
browser errors; an exact effect-frame capture and physical-device FPS remain
unverified.

## v199 candidate · Red Sea water surface

The shared water-wall mesh now has a denser breaker crest and surface normals.
Animated caustic light, view-angle glints and broken foam lace add depth to the
water itself. The corridor size, 1.22-second hit, damage, turn order and
cooldown remain unchanged.

Run `node pilot/test-red-sea-v199.mjs` and `node pilot/test-spells190.mjs`.
This remains a local pilot candidate; do not publish before the planned v200
review. The rebuilt desktop preview and actual cast produced no WebGL or
console errors; an exact effect-frame capture and physical-device FPS remain
unverified.

## v200 candidate · Reference-inspired cinematic impacts

The hail volley now gathers beneath a swirling storm eye with animated rings
and jagged lightning feeding the existing row-wide meteors. The Red Sea walls
rise higher with a stronger inward curl, while a blue-to-gold shaft lights the
dry corridor. These are procedural, texture-free effects sized for the pilot;
the 30 hail damage, 1.69-second hail hit, 20 Red Sea damage and 1.22-second hit
remain unchanged.

Run `node pilot/test-reference-vfx200.mjs` with the v198/v199 effect tests and
the full pilot regressions. This is a local candidate; hold publication until
the v200 review. All 11 pilot regression tests passed in ten repeated sweeps.
The serpent regression now compares v200 against the v199 combat baseline and
avoids targeting defeated enemies or continuing after the encounter ends. A
fresh local browser load confirmed hail and Red Sea damage/cooldowns at desktop,
390px and 360px, with no console/page errors or horizontal overflow. Earlier
shader errors were not reproducible in the fresh session. Exact effect-frame
capture and physical-device FPS remain unverified.

## v201 candidate · Samson in the existing Eden pilot

The existing `eden184.html` keeps Moses as the default. Its companion button
reloads the same arena with `hero=samson`; there is no new page, no production
or save-system change. The provided FBX was reduced to 20,000 character and
3,000 jawbone triangles, with a self-contained 1K runtime palette texture (2K source retained), 27 weighted
joints, and four authored clips. The separately modeled jawbone follows the
right-hand bone. Samson approaches the chosen target, strikes, then recovers
to his original position; gate and row-sweep visuals are pilot adaptations of
Judges 15:14–16 and 16:1–3. The three prototype actions use 14 single, 20
per foe in the selected row, and 30 single damage with existing cooldown
mechanics. Moses retains all four v200 skills and damage rules.

Verification: 1,446 rig samples and four target weapon contact checks (maximum
gap 0.143 world units); 11,085 paired v200-v201 Moses combat ticks; Samson's
full three-wave combat at 1146x760, 390x844 and 360x780 with exactly once damage,
cooldowns, root cleanup, no poison carry. Build and Worker static-response
validation passed, main HTML and Moses GLB byte-identical; standalone Samson
page returns 404. Managed preview is unavailable for this custom Worker;
live WebGL animation and physical phone FPS are not established by these
non-browser tests. Color seams and detailed finger/cloth polish remain
first-pass limitations.

- Deployment size adjustment: original 2.93 MB rig exceeded the existing Worker limit; 1.37 MB runtime GLB keeps all 23,000 triangles and 27 joints, 1K JPEG color atlas, 128px roughness/metal map, normalized 16-bit UV and 8-bit skin weights. Repeated rig/combat parity checks passed.

## v202 · Samson visual remake
Meshy 7.5 four-view textured T-pose source (20,000 triangles) replaces the
locally painted v201 body. Rig check passed and Mixamo skeleton has 52 joints
including 30 finger joints. The separate 3,000-triangle jawbone remains attached
to the right-hand joint. New arm IK poses, bent and grounded legs, and an
additive target-height pitch correct the attack arc; motion tests verified
four exact target contact samples with max gap 0.075 world unit and 1,446
pose samples. Gameplay remains unchanged: 11,085 paired Moses ticks and all
three Samson 3-wave cases at desktop, 390px, 360px. The 2K PBR source is retained
outside the Worker; the runtime GLB contains 1K base color, 512 normal and
128 metal/roughness maps and normalized quantized weights/UV/normals, totaling
1,409,648 bytes. No new page, no saved-data or DB change. Real browser rendering
and device FPS are not established by these non-browser tests.

## v203 · Samson: Last Strength
Replace the former jawbone sweep with two independent sandstone pillars. The
biblical event (Judges 16:29–30) has Samson brace against the two pillars and
bring down the building; throwing the pillars is the game's fantasy
adaptation, not the literal account. On the actual 52-joint v202 skeleton,
bracing, lifting, winding up, release and follow-through poses are sampled
and blended, with both columns tied to the actual palm locations until
release at 1.48 s. The columns fly separately and their leading ends contact
the selected row at 2.04 s, then break with dust and stone fragments. One
remaining foe receives two distinct visual landings but one damage commit.
Existing 20 damage per selected-row foe, one-turn cooldown, overall stages
and rules remain unchanged. Basic jawbone strike adds a fading approach and
return stride, and idle adds subtle chest breathing. No new character asset
or page; v202 model is byte-identical. Verified 1,446 pose frames, dual palm
tracking/release/landing tests for two and one target, exact 11,085 Moses
parity ticks, Samson three-wave tests at desktop/390/360, build and Worker
validation. Actual browser WebGL playback and physical FPS are not established.

## v205 · Samson: imposing pillars, combat polish
The 3.92-unit paired sandstone columns now tower over the 2.44-unit hero
(1.61x). The gripping poses use curled fingers, a wider release stance,
separate target-aware flight paths and impact debris. The pose mixer restores
the previous clean local bone transforms before evaluating each clip to
prevent additive rotation drift across repeated renders. Hit, flinch,
victory and defeat have distinct poses; the synthesized cues are played
independently of existing music and data, with a pilot-only mute button.
Samson remains part of the same Eden pilot. Damage, cooldown, asset bytes,
music, save rules and the original game are unchanged.

Validation: 2,892 posed samples, minimum paired shaft centerline clearance
0.871 units, maximum real jaw contact gap 0.060. Raycasting actual pillar
meshes over both targets, solo/paired, desktop/360/390, normal/manual/drag
and reduced-motion views: held face/chest/waist occlusion 0/12,312, with
brief occlusion only after release (248/14,256 total probes). All 52 bones
repeat identically across 60 samples for seven poses; three-wave full
combat and invalid input/cooldown/defeat at 120/30/~5 simulated FPS pass.
Moses v200 11,085 paired ticks match. Ten finite PCM cues plus asynchronous
first-gesture, mute and cleanup regression pass. Actual phone GPU playback
and speaker listening remain unverified.

## v206 · Samson: Ground fracture & Gaza gate
Two pillars keep the gameplay contact at 2.04 seconds; 115/139 ms later their
real support points hit the terrain. Each fractures into 14 large fluted
shaft/capital masonry pieces plus 6 smaller chips, rigged in one draw call per
pillar, with ballistic bounce, settled rubble and bounded dust. Clearing
removes all remnants. Gaza gate is a 3.72 × 2.54 unit timber double gate with
leaves, posts, lintel, locking bar, fittings and procedural grain. Both hands
track the actual bar until release, then the gate makes contact and fractures.
Judges 16:3 describes carrying the gate, posts and bar; throwing it is a
fantasy adaptation. Contact 1.53, action duration 2.34, damage 30 and cooldown
2 are unchanged. The main game, music, data and existing media remain intact.
Validation: 4 pillar target modes, 160 continuous fracture origins, 1,013,760
terrain vertex probes and 128 settled frames; Gaza gate 470 poses, 24 aborts
and restarts, 2,916 camera/pose checks with 0 blocked, palm gap <0.000001,
8 draw/2,144 triangles. Previous v205 pillar framing, 2,892 pose samples,
all 52 bones, 11,085 Moses parity ticks, three-wave fight and audio tests
pass. These are numerical and offline visual checks; live GPU FPS and
speaker listening on physical devices are still unverified.

## v207 · rear three-quarter tactical camera & HUD
The party now appears lower-right, facing its upper-left opponents from a
rear three-quarter elevated camera rather than the former side view.
No reflection or relocated combat colliders: attacks and world coordinates
are preserved. Existing Eden scenery is rotated to the new view and floor
queries inverse-transform into that terrain, keeping rubble on the actual
surface. The party has green HP, hostiles red HP and selectable bars.
The right skill rail on desktop/landscape becomes a command dock on portrait;
turn/wave and settings use a compact top area. Portrait idle framing is 12%
closer, with large skill framing easing back to its verified distance.
The same Moses/Samson individual selection remains; this is not yet a
multi-party combat system.
Two independent Astra Ultra reviews evaluated 11,844 actual camera/skill
pose combinations at six screen sizes; pillar/gate occlusion, clipping,
formation reversal, and HP label collision all zero. 126 idle pose/camera
checks likewise showed no character/label clipping. Actual rotated terrain
debris probe 1,013,760 vertices, 11,085 exact Moses combat ticks and all
Samson state, three-wave and audio regressions passed. Offline model
comparison is not a live WebGL or physical-device FPS test.

## v208 · Gaza gate: physical ground break
The 3.72 × 2.54 gate contacts the selected foe at 1.53 s, remains intact
until the actual terrain contact at 1.675 s, then breaks into 46 pieces
(boards, braces, posts, lintel, bar, straps, rings and splinters). Timber
and metal preserve material identity and use two skinned debris draws.
Pieces bounce, slide, settle on the queried ground by 2.163 s and are
cleared by the unchanged 2.34 s action end. Damage 30 and two-turn cooldown
are unchanged. Two independent Astra Ultra passes: 2,683,440 terrain
vertex probes, zero penetration, 30 aborted/repeated actions, 756 camera
configurations with no clipping/skill overlap, and v207 framing and combat
regression. Actual physical GPU FPS remains unverified.

## v209 · reference-oriented diagonal formation
Both heroes face the actual opponent group at rest, with a roughly 30–31°
upper-left projected forward direction and 35° party-to-enemy centerline.
The two enemies look toward their ally target rather than a fixed azimuth,
and stand along a depth diagonal. Camera and cast yaw ease from rest to
existing verified skill positions, preserving actual staff/target contacts.
A new tight-formation issue where the paired pillar shafts crossed was
corrected by diverging their axes at landing, retaining the same damage
contact and floor break. The current 1:2 individual-hero pilot is not yet
the user's multi-unit reference formation.
Validation: 16 actual Moses casts at both targets / 5,836 paired states,
20 staff/rod/snake phase probes, Red Sea horizontal contact error zero;
1,928 paired-pillar poses, 16 original contact points, clearance 0.9895
paired / 0.8601 single; 11,844 camera / pose combinations with no
occlusion, clipping, reversal or HP collision; existing v208 ground and
combat regressions pass. Real GPU playback and physical FPS remain untested.

## v210 · opt-in two-hero team battle
The existing Eden pilot supports a team-only `?team=1` route on the same
page. Both original GLBs are live independent heroes with their own
100 HP, weapon/skill poses, cooldowns and selected enemy. Each round Moses,
Samson, then living enemy counters; dead allies are skipped, poison ticks
once per subsequent round, and wave switches cannot inherit old counters.
Enemy HP is doubled **only for the team pilot** to fit two characters.
Single hero, main game, save data, assets and music remain unchanged.
The tested echelon uses Moses [-3.74,.06], Samson [-1.30,1.60] in world
x/z coordinates. Independent 6-screen HUD and true mesh/skin intersections
verify both allies and all seven skills, without cosmetic duplicate units.
Final QA: 93 actual casts, 7,196 state snapshots, 33 enemy counters, 139
actual contacts, 53 resets, 3-wave victory at 30/5 Hz with identical outputs.
1,696,402 ally/body/weapon samples, 7,560 held-prop face/chest rays, minimum
other-ally contact clearance .903; 796 posed skin samples, 141,356 direct
nearby triangle intersection tests over the four Moses spells, zero
penetrations. Four HP labels in 2,772 layouts across six viewport sizes,
minimum 4 px gutter. All single-player regressions passed, including 11,085
Moses parity ticks and v209 16 actual new-position casts. Offline rendering
and numerical tests are not physical device GPU or speaker measurements.

## v211 · Eden set polish, no gameplay or camera revision
Same Eden watercourse, waterfall, vegetation, rock and terrain media:
the existing grass/soil materials form a more continuous clearing to
the rear, peripheral rocks/trees frame it, and the near water is rendered
as subdued shallow shoals. The bright river edge appears about 1.32 world
units farther back at the median without physically moving water or
changing combat floor positions. Team-only portrait/status cards are
cropped from original library art (moses139.webp, legendsB69.webp), with
actual HP/turn/KO. No new binary assets. Sixteen combat/camera/skin modules
and terrain positions are byte-identical; 7 native shader pairs, 240
background ray checks, 484 art-space lane probes, 128 card states, all
team core/viewport regressions passed. Background submissions 20/10
main/shadow unchanged, instances 3323→3111, triangles 388028→387604,
one existing pollen batch blended instead of opaque. Actual device FPS
and sound playback remain unmeasured.

## v212 · David, third live companion
A user-approved four-view David concept was generated with Meshy 7.5 and
rigged with a Mixamo biped including finger joints; 36 approved credits
total. Runtime GLB is 1,638,768 bytes/15,000 triangles/12,084 vertices/53
joints, preserving source geometry and weights, with reduced PBR textures.
The same Eden page has a new opt-in `?team=3` (Moses, Samson, David in turn
order), not a separate page. Individual and two-hero modes remain.
David's procedural in-game sling and stone/large sword are separate from
the body. The user's final requested pilot actions are 14 single sling,
24 strong sling, and 30 single sword (contact 1.38 s, duration 2.34 s,
CD2); no mark. The sword approach avoids the non-target foe, makes exactly
one target contact and retreats. Inspired by 1 Samuel 17:49–51; the
battle attack is a fantasy adaptation. 686 posed samples, 18 real David
contacts, 20 target/skill combinations for actual 3 GLBs, 10 reset paths,
20-action 3-wave victory, 23,220 blade/head/hand camera samples, and
all prior solo/duo regressions pass. Physical-device WebGL FPS remains
unmeasured. Only the new GLB is initially seeded via the immutable R2
media index, existing media keys and save API untouched.
