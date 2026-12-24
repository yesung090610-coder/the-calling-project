# Mobile battle work · v229 development validation

## Changes

- Five-vs-six player: run exactly one requestAnimationFrame while active (no frame-rate cap, downsampling, changed particle density or input throttle). Suspend the actual request on pause, document hide or BFCache; resume on a fresh clock. The settled result remains parked. Targets, icons, sounds and camera projection are unchanged.
- Cache the 11 HP DOM nodes, four skill subtrees and each unit's projected point; update text, accessibility properties, bar visibility and transforms only when different. No change to label collision/search geometry or 1× / 2× combat arithmetic.
- Story renderer uses the same frame pump, and an *exact* screen-coordinate label layout cache. Sub-pixel movement, slot/order/visibility or viewport changes invalidate it without waiting a frame. A deliberate resize of a visible paused view may submit one redraw. Reduced-motion setting, mesh geometry, textures and materials are untouched.

## Compared with v227

Reference is the developer Site v227 source (`97dbe9f`; every file in pilot/*.js matched the final-reviewed v227 tree). Eight mounted scene comparisons: 320×568 1× normal / 2× boss, 360×800 1× boss / 2× normal, 390×844 1× normal / 2× boss, 667×375 2× normal and 1146×760 1× boss. The harness parses the actual five hero rigs and plant or serpent geometry; browser DOM, GL texture decode, time and GPU drawing are test doubles.

Across **42,262 paired frame steps**, every per-run checksum of camera, label positions/visibility, character positions, HP, turn and visible message matched v227. Normal ending HP: 100 / 91 / 100 / 81 / 100; boss: 100 / 82 / 100 / 54 / 100. No loss of active callback/render cadence. Calls to the counted querySelector method fell from 58,112 to 10,932; calls to the instrumented hidden/disabled/text/title/setAttribute setters from 607,806 to 69,164. These counts are JS work, **not** frame rate or browser mutation-observer records. In each run a simulated 30-second pause and a separate 30-second hidden interval both went from 1,800 callbacks to 0. Cached textures and shader/draw budgets are not claimed to decrease in active combat.

## Story and resource checks

The mounted story view, canonical synthetic battle kernel and genuine posed GLBs were exercised for sparse 1/3 or full 5-person parties (320/360/390). Only selected hero GLBs loaded. In 1-10 the serpent was requested once at wave 3 and not in the first two waves. Frozen submissions were zero; resume, resize, partially played casts, closed view cleanup and a boss win were verified. Test uses static-scenery, graphics and asset-I/O doubles and does not prove browser pixels. The pilot HUD test independently exercised WAAPI speed/pause, BFCache and retry. Static PBR size estimates are not device memory or measured VRAM; the five unchanged GLB sources total 9.756 MiB.

## Reproduction

Run from a checked-out version with the bundled Three.js dependency. No account, DB, network calls, money or actual saves are used.

    node pilot/test-mobileFrame229.mjs
    node pilot/test-memoStoryChips229.mjs
    node pilot/test-playbackHud216.mjs
    node pilot/test-mobileScene229.mjs 390 2 1-10
    MOBILE_SOURCE229=/path/to/reviewed-v227 node pilot/test-mobileScene229.mjs 390 2 1-10
    node pilot/test-mobileStory229.mjs

Use `STORY_SOURCE229=/path/to/story-checkout` if the story candidate is in another tree. Rebuild the full candidate after merging feature branches; do not copy an older mobile-only bundle over it. Physical phone FPS, energy use/heat, actual GPU memory and cold-network load times are **unmeasured**.
