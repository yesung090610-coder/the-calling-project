# v232: Eden 3D entry blank-screen recovery

Parent: v231 1e949917a0a86844c7341fc077feb28728c28cf2. No account, save, reward, model, texture, sound or music assets changed.

## Reproduction
- Story → Eden → 1-1 has two separate controls. The exact “3D 체험” link used target=_blank to open the fixed five-hero showcase, while “내 편성으로 3D 전투 시험” mounts the selected Story party in a modal. These paths must be tested separately.
- On v231, delaying the first canonical worker response until after the Story scene's first animation tick reliably crashed the actual cast at poseFoes: Cannot read properties of undefined (reading 'pose'). The next frame was never scheduled. Test runners that applied an initial snapshot *before* the first frame had missed it.
- Showcasing the *public v231* standalone link in managed Chrome produced an explicit WebGL context creation failure (GL_VENDOR/GL_RENDERER Disabled). This does not establish why the user's particular phone showed no content. 27 original public HTML/script/style/GLB/image URLs returned 200; all non-HTML bytes matched the checkout. The edge adds a hosting script to the public HTML; its actual module URL matched v230 as expected for the unchanged standalone pilot.

## Changes
- Dedicated 3D showcase opens in the same browsing context. Entry is unavailable in an ongoing 2D battle to avoid normal pagehide/abandon handling. Direct links still work. Back restores the previous map when available; an independent deep link offers the main 2D game.
- Visible illustrated, screen-reader-accessible shell exists before module loading. It remains until the first drawn frame: context creation, assets, delayed downloads, missing module, empty frame, all failed shader links, runtime draw errors and lost contexts each retain a way out. Failed/slow loads offer reload without changing a save. The background HUD is inert while covered. Ordinary WebGL2 settings and all models remain unchanged; if normal context creation fails a second request permits no MSAA and default power preference. On small screens hero/enemy GLB decodes share two slots.
- The Story view does not start its frame loop until the first valid authoritative snapshot has populated all enemy models. The cast independently refuses to animate without that snapshot. Both the illustration and loading label remain until a real render submission. Late results of a cancelled attempt can't remount or affect its replacement.

## Verification
- Exact production entry & worker routes, 36 canonical/deep/stale route cases, DB-forbidden static responses, 107 unchanged media objects. Baseline/after real-rig startup race reproduction.
- Physical-geometry harness with full and sparse parties: 320/390 × 1-1/1-10 × 1×/2×; every living hero/enemy has visible geometry within the first camera frustum. Slow-load cancel, immediate reentry, first-draw rejection, lost context, disabled GPU, zero triangles and all failed shader links tested. Render harness verifies submission, not pixels.
- Independent five-character fixture: 8 normal/boss/speed/size combinations, all 3 waves completed; clean exit and zero paused/hidden callbacks. Story: 11 entry/rollback combinations, 30 isolated progression runs across all stages / 489 turns / 90 waves; actual canonical skills, boss + guards, 2D fallback preserved.
- Managed Chrome, DB-free preview: clicked the real showcase link, confirmed same tab, WebGL 2 explanation, retry and Back; tested separate Story modal retry/map return. In 320px and 390px Chrome frames, both recovery controls measure 44px high and stay horizontally on-screen. Physical iPhone/Safari, real browser WebGL scene pixels and device performance were not available and are not claimed.
