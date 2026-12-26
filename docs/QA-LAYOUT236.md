# v236 B option — official Eden placement refinement

User selected this comparison option for the official Story; the build is a
local candidate and should not be assumed deployed. The original separate
pilot remains the same formation and fallback path.

## Changes
Native canonical slot order stays [front1, front2, rear1, rear2, rear3].
The existing five position layout table by native actor position index changes
only in the official entry's pre-animation placement:
`[[-3.39,-.30],[-1.67,1.46],[-2.78,-1.84],[-.85,-1.82],[-3.70,1.14]]`.
The six normal enemies, original terrain, camera profiles, sizes, animation
controllers, 17 skills, original media, battle progression/target rules and
settlements remain unchanged.

In 1-10 mixed final wave, the former rear flower container was mistakenly
assigned canonical melee vine id3. The official serpent now occupies native
rear container 5 and canonical IDs retain three melee rig containers and two
ranged containers: [1,2,3,4,5,0]. Original standalone serpent slot1 is unchanged.
The actual boss HP HUD and selection follow the actual serpent container.
The genuine role/mesh pairing is enforced, including original serpent group.
The serpent itself remains [4.6,2.4]; the three front escorts retain existing
roots; rear escort id4 [6.48,-1.22] -> [6.25,.70] and id5 [5.20,5.62] ->
[4.70,5.80]. These are only presentation placements; canonical damage and rewards
remain solely under the existing main game authority.

## Actual-source verification
- The previously rendered comparison B meshes and camera were re-exported from
  the isolated official-only table; all names/HP/positions/geometries/material
  transforms/cameras and packed geo.bin bytes were identical on 1-1 and 1-10.
  The comparison boards use original textured GLBs and reconstructed native
  scenery in Blender, same original lens and synthetic party, not live UI,
  GPU gameplay or hardware FPS.
- 600 actual native mounts (120 full orders, 25 solo any slot, 5 mixed sparse
  each at 1291x894 / 390x844 / 320x568 / 667x375) and 3,000 render submissions.
  38,178,816 actual projected vertices; clipped/duplicate/home/HP-label/absent
  errors zero; minimum ally body visibility 94.95–96.82%.
- Original vs B front depth spread 1.157m -> .421m, rear .503m -> .232m.
  Minimum stationary ally separation 1.473m. Actual source mesh silhouette
  separation across 120 full orders worst (A to B CSS pixels):
  normal 1291:43.52→72.10, 390:27.11→39.27, 320:23.72→31.67, 667:19.27→31.06;
  W3 boss 1291:28.79→51.13, 390:25.53→26.04, 320:16.62→24.22, 667:14.59→22.93.
- Actual final six-opponent body visibility minimum 98.09%, rear escort4
  100% vs old .5/1.5% on mobile, rear escort5 99.9–100% vs old 62–75%.
  17 roots' .75m dry footprint: 1,088 samples, minimum -.06663m vs water -.17m;
  60 straight-root attack lanes / 6,060 samples all dry.
- Exact native full-rate movement witness: original W2 turn8 Samson jaw
  passes near David. Closest root gap original .335m, first rejected candidate
  .248m, final B .448m. Actual 38k posed triangles' crossing pairs 2571→1834;
  existing motion has some overlap, not eliminated. No motion code changed.
- 300 canonical complete Story battles using final B positions (1-1 and 1-10
  each 120 full permutations and 30 partial subsets), 4,790 actions,
  171,374 renders, 666,480 home assertions, zero drift, canonical first clear
  and replay reward rules preserved. The later scope isolation had byte-identical
  official mesh/camera/role snapshots for all six waves and 600 exact native
  mounts. Final numbered-source actual boss HUD selection and counter source
  slot5 tested.
- Original v235 standalone camera/slot source byte-identical, old procedural
  silhouette suite, actual plant-layout suite, original boss HUD, and standalone
  390px 2x final stage simulation hash
  `8bf8f7aba01b991590798e0f4430476a0414d516db8c4eebca75a6b1345abeae`
  unchanged. All 26 original source/media pins pass (including Jericho/solar,
  existing camera/fog/impact/audio assets). Original Jericho 159 pieces,
  22 dust/36 debris, lens, audio request timing and camera kick preserved.
- Original 2D, actual synthetic campaign progression, first/replay/defeat save
  behavior and 86 seeded cinematic simulations pass. 107 binary media immutable.
  No real account data, real save writes or costs.

Independent reproducibility:
`MOBILE_SOURCE229=. node pilot/test-formationGround236.mjs`
`MOBILE_SOURCE229=. PLACEMENT_FULL236=1 PLACEMENT_STRICT236=1 node pilot/test-formationBaseline236.mjs 390 2 1-10`
and `FORMATION_CASES235=all FORMATION_SILHOUETTE235=1 FORMATION_EXPECT235=pass node pilot/test-officialFormation235.mjs 1291 894 1`.
The original actual Story full matrix is `python pilot/test-formationMatrix235.py`.
GPU/device playback and FPS are unverified; the managed browser disables WebGL
and no independent connected browser is available on the user's Windows computer.
