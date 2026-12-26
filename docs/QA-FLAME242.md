# v242 · 불꽃의 용사 UI 통일 2단계

## 승인된 범위와 실제 게임 경로
기존 v240/241의 실제 불꽃의 용사 게임 공용 프레임을 모험(성경 지도, 스토리, 던전), 실제 에덴/다른 지역 스테이지 및 기존 성경 이야기 대화상자, 정식/독립 3D와 기존 2D 전투 HUD에 적용한다. 전투 명령/상태/재화·던전/출전 등 실제 게임 상태를 표시하며 별도 미리보기 엔진이나 대체 데이터가 아니다. 스킬 동작/타격 개선은 이후 별도 범위.

- 실제 `gameFrame20(3/8/10)`은 기존 v241 공용 header/resource/subnav/dock/실제 상태 panel을 재사용. 실제 2D 전투가 있는 8번 페이지와 간편 모드 및 다른 페이지에서는 기존 frame으로 위임. 홈페이지, 동료·장비·덱 UI 로직을 변경하지 않는다.
- `atlas()` 원본의 10개 지리 좌표·SVG 지도·전사 그림·실제 버튼·선택 카드 HTML을 완전히 보존. 기존 첫 화면을 막던 긴 동료/이전 시련 기록만 원래 내용을 포함한 아코디언으로 이동한다. 실제 지역 선택기는 같은 원본 select 및 `visit()`를 사용한다. 기존 공용 active translate가 누르는 순간 원래 핀 중심 translate를 덮어써 pointerdown은 button, pointerup/click은 DIV로 떨어지던 실제 오류를 원인 그대로 수정(원래 지도 중심 및 크기를 눌림 동안에도 고정, 밝기만 피드백). 원래 지도 버튼 속의 SVG가 전역 배경 SVG 위치 규칙 때문에 커져 겹쳤던 문제를 해당 SVG만 정상적인 최대 크기와 pointer 투명 처리로 수정. 위치는 이동하지 않는다.
- 실제 Story 원본 12장 `points22`, `roads.webp`, `lands.webp`, 각 지역·인물 삽화, 원래 스테이지/전투/잠금·다시 도전·기록·주간 던전/보상/입장 조건을 보존. 모바일 선택 지역 원래 얼굴 그림은 긴 본문 높이에 늘어나지 않게 고정된 크기. 짧은 화면에서는 현재 선택·입장 버튼과 스테이지 prev/next를 우선 접근한다.
- 기존 Eden 지도 `eden-stage-map182.jpg` 원본, 740px minimum, 원래 10개 상대 좌표/별/단계/레벨/3 waves/6 enemies, 1-10 기존 보스 붉은 이중 금 테두리·1.15 scale·애니메이션과 원본 SVG를 그대로 유지. 짧은 portrait/landscape는 스케일을 줄이지 않고 같은 그림의 pane 내부에서 가로+세로 pan, 실제 original `selectEdenNode107()` 이후 선택 node를 해당 scroller 안에서만 세로 보정. 기존 stage DOM/판정 소스/입장/클리어/재도전 그대로. 다른 11개 지역 stage grid, 현재 상태와 기존 첫 승리 기록·별·잠금·3웨이브 조건/버튼, 130 기존 성경 이야기의 그림과 진행/건너뛰기/다시보기 유지.
- 실제 정식 및 독립 3D HTML의 기존 native 스타일 맨 끝에만 v242 HUD CSS를 추가. 기존 DOM, 실제 iframe의 release=239 및 기존 meta/boot/module URL·bundle byte 그대로. HP/타겟의 원래 hit solving에 속하는 표시 및 클릭 rect/44px pseudo 크기를 바꾸지 않는다. 기존 17개 스킬/타격·여리고·보스 2페이즈·독/유혹/원래 음향·카메라·캐릭터 모델 유지. 기존 2D `#app[data-zone=battle] .arena`만 별도 좁은 CSS로 패널/명령/결과 스타일과 작은 터치 명령 높이를 조정. 실제 전장 및 actor 좌표/원래 animation/판정 JS 그대로.
- 새 binary/합성 음향/아트/캐릭터/유료 생성/실사용 저장값/DB/외부 repo/배포 작업 없음. 기존 v240 OFL 폰트 재사용. 이 단계의 새 고정 한글 30/30 subset에 포함.

## 정식 게임·미디어 불변
Base v241 `1237d700a9ee3a1839a3b0eb7d851f7ad20d4132`. Original 115 immutable binary asset metadata + bytes exact. 3D `web/eden184.js` SHA256 `42d71af5f9064c2c1845c61becbae9f3dd228a745ad2516d7e7bcdcc59ebb3e6`; `web/edenStoryKernel229.js` `4d908ca15b3ebbf207a18f5a24fbd93e7fd331e9559773f119798abeb8a69b86`; `web/edenBoot232.js` `7a7dd1022cdef013ac016cb3bfc782c82d2cd06994bddc989791e84e9a49c7d7`. 기존 map/roads/depths/stage region/enemy/reward/boss/animation/audio/canonical 3D source unchanged. `web/flamePanels241.js`만 화면 spec 인자를 일반화하고 기존 4/11/12 실제 출력 byte 비교 exact. New 3 scoped web source files and original index link. Original entire pilot tree unchanged. Build synthetic classic kernel explicitly omits new UI-only wrapper, so canonical kernel exact source/hash retained.

## 자동 검수 재현
```sh
npm run build && npm run validate
node scripts/test-flameAdventure242.mjs # BASELINE241=<exact v241 checkout>
node scripts/test-flamePanels241.mjs # BASELINE241=<exact v240 checkout>
node scripts/test-lobby240.mjs
node scripts/test-flameCanvas241.mjs
node scripts/test-eden-stages.cjs
node scripts/test-region-stages110.cjs
node scripts/test-story-retry113.cjs
node scripts/test-eden-story130.cjs
node scripts/test-battle-exit.cjs
node scripts/test-eden-impact.cjs
node scripts/test-eden-phase128.cjs
node scripts/test-eden-turn146.cjs
node scripts/test-mosesbattle144.cjs
node scripts/test-edenStoryRoutes231.mjs
node pilot/test-entryWorker234.mjs
node pilot/test-officialSafety234.mjs
node scripts/storyGate239.mjs
node pilot/test-jerichoSourceIdentity234.mjs
```
- Independent native source realms exact compare: 30 actual map city/selected/clear states (3 clear patterns x10) original entire native SVG+buttons+selection markup exact; all old actions, exact original select once; 13 progress states (0–12 chapters), 156 captions byte match except declared visual class, 1,560 real Eden/region selected stage panels exact; six native dungeon screens, original simple mode and all unrelated existing frames exact, no simulated render writes. Compact scroll selector unit preserves real stage info, tall pane original vertical position. Actual geographic trial calls the native start/draw path with identical one save checkpoint, return another identical save, theme frame↔original battle frame only, no extra gameplay or save. Original real 3D 1-1 to 1-10 continuous 30 waves and story entry cards, final exact +25G/+50XP/+20말씀 once, replay zero, stale/restart/exit/lock/fallback/reward and 26 Jericho source/pose/camera checks all PASS. Built exact GET bytes of root/3 scoped styles/scripts/original iframe, 3 WOFF2 routes, no DB access.
- Source fixture 115 media no bytes changed, old boss/eden/region/map/road/depth JS unchanged, original HTML/DOM exact except appended 3D CSS. New three UI text files, three previous text files changed (index, common frame, 3D HTML). Older v241/240 regression only updates known exact permitted changed UI list and leaves battle bundle/kernel strict. 314 roster/order/partial/fallback, 32 codex, 96 profiles, 27 legacy, 19 transactions, 84 canvas layouts/1,556 targets pass.
- Native 2D/story tests: 1-1..1-10 30 six-enemy formations, all original difficulty, original 27 ordinary waves, exact three-wave boss, 11 other regions ×10 stages/330 waves/99 victory-next, existing stars/locked previews/reward replay/idempotency, exit/retry/cleanup, original 1x/2x contact/audio/phase, inherited saves and existing story. No DB or actual user state.

## 독립 3D 실제 native + 브라우저 HUD
Exact CSS-only HTML SHA256 `4937b796c938a702c08a6f7da72ab8322beb9965d283f0485317d74700da5168`. Prior accepted v239 exact 300 native synthetic comparisons replayed:
- 300/300 exact all fields, 150 normal+150 boss, 291 wins/9 losses, 4,816 canonical actions, 172,771 native renderer-boundary frames, 667,545 home checks, minimum stationary clearance 1.47299m. Existing original skill/model/pose/camera/damage/timing/audio source unchanged.
- 16/16 native 320/360/390/667 ×1x/2x ×1-1/1-10 frozen lifecycle exact old sim/visible hash, 32,200 renderer frames/32,216 gameplay updates, overlap0; 34/34 (17 skills ×1x/2x) complete old JSON exact incl original audio event, effect timing and canonical state.
- Managed Chrome actual original HUD DOM/helper with synthetic canonical state, 53 official viewport×state checks (including 1291×894 original user viewport): all native main controls min44 and no viewport/primary panel/labels overlap. Actual Chrome 561 target hit probes on accepted v239 original 44px witness zero wrong (exact current target ids8/9/10); auto, speed, menu/pause unchanged. Original standalone HUD checked separately; injected official-only phase banner from helper is not claimed present in standalone.
- This is real browser CSS/DOM/interaction + CPU original native scene boundary and synthetic canonical state, **not actual hardware WebGL or physical phone FPS, speaker playback or GPU verification**. No user account/real saved values or paid action used. Evidence `v242-hud-evidence/final-cpu-verification.json` (cloud QA artifact adjacent to checkout), exact 300 row log, 16/34 replay JSON.

## 독립 실제 브라우저 모험/스테이지/2D 검수
Synthetic memory-only actual v241/v242 native app browser fixtures and exact source. Baseline map atlas y838/745/602/517 (320/390/667/1280) behind prior long party/history; v242 actual map first. PC final y234–784, before fixed dock y819, both trial/destination buttons bottom577/693. 390 initial full original geography visible and compact selected card; 320/667 scroll with original city picker. Original sprite child fixed, thirty trusted actual pin taps across 390/667/1280 exact title, selected aria, original quick select and route function; baseline pointer failed. Four sizes 44 controls all ≥44 and no hit overlap; corrected measured 667 Jerusalem/Jericho corner overlap. Final actual geographic trial 390 Jericho→native 시련 도전, five ally/four escort original TURN0 without map frame; exit decline exact fight, accept returns themed map and same selected Jericho, fight null and gold/words/ore/stars/wins unchanged, no API writes/runtime errors.

- Actual Story native original approved map and 12 coordinates, fixed mobile hero art: 320/390/667/1280 hero h100/112/82/161 rather than old 999px mobile stretched streak; actual stage CTA bottoms213/515/273/456 above respective dock. Existing 52 controls min44. Trusted-event witness discovered inherited generic active translate overriding route anchor; scoped corrected; exact final CSS 636d37d2 actual trusted 390 single-view pointerdown/up/click all 12/12 on the intended original BUTTON (both capture+bubble), selected all 12 names correct, original animation/coordinates unchanged.
- Actual Eden modal 4 original viewport selections text/levels/stars/locks exact, all 15 controls min44. 320 selected CTA ends493/542 before modal bottom554, 390 695/744 before823, 667 split selected CTA bottom259 with nav bottom365 before366, PC both CTA within modal. Actual previous/next across all 10 nodes in 320 and 667 (20/20) correct hit + selected center inside original 740×364 art pan, existing locks and boundary arrows, no coordinate mutation.
- Actual 2D Eden 1-1 4 viewport board and 44 actor/enemy relative geometry match original to max 0.000016px; starting canonical state exact. Actual B front selected/dies; rear is locked until front zero, all five basic, charged Moses snake/Aaron support, AUTO 2× victory turn17 and three stars, next original 1-2 turn0 W1/AUTO, exit decline fight exact then accept only removes fight, wallet unchanged. Actual official route Story→Eden→3D start→original Genesis 2:8–9 card→nonce-bound exact `eden184.html?stage=1-1&release=239#story234=…` iframe, managed WebGL2 unavailable and honest original 2D option appears. Real 2D fallback click removes iframe; exact 1-1 TURN0/W1+seen1, no rewards/clear/stars, native actor geometry unchanged, all43 controls ≥44. Actual native 390 1-10 Lv15 three-wave six-enemy original 3D nonce iframe → honest WebGL2 failure → original 2D same TURN0/W1/wallet. AUTO 2× W3 snake ID0 HP95 + exactly five guards; real native victory turn19, chapter0→1, three stars, +25G/+20말씀, ore unchanged; correct Genesis 3:23–24 epilogue and result return. No API writes or postboot errors. Actual GPU/physical device not tested.

- Additional actual 360×800 and 768×1024 map/Story/Eden: 44/52/15 controls all ≥44, 10/12/10 original nodes, no city or Story pin overlaps, both actual Eden CTAs within modal (bottom743<780 and765<898), no runtime errors/writes. All six requested main viewport sizes now covered.
- Additional actual regional Ararat locked preview on both sizes: all 10 each (20/20) selected correct with original locked CTA, original ruby boss art and 115% size. Original actual boss animated aura overflow made a decoration-only horizontal scrollbar; final CSS only clips overflow outside regional route/dialog while physical button and visible boss art inside unchanged.
- Actual native dungeon 360: all six gates selected correct title, recommended levels [1,3,5,7,9,12], exact native rewards 말씀25/강화석5/공용조각2/각성석2/다윗 물매/뽑기권2, free entrance, all actual enter26(k) CTAs 44px high and all visible buttons ≥44, no horizontal content overflow or errors/writes.

### Final exact built source
Main HTML `37d88dfd7d8df29f2dc56b1b648096fe81d8dbd9e35f91050e8bc72b1a5d73ca`, shared flame frame `2a2fd954fef4e678d1655db628d447751d05af3330025a0c2556f3a46627c58a`, main Adventure wrapper `c8afc51646e81cfffecd23c4625188857011632d65ed40d5f4ab297fa067546b`, scoped Adventure CSS `f8dd72b44a7be1db0c56d440a27b83ee8332c7f0a58139d21deef71f1277f77a`, scoped 2D CSS `2431b29da0e265c72d00d8ab98a4ae4579ff7a9a204ec415fc652a6a92699222`, 3D original HTML + appended scoped style `4937b796c938a702c08a6f7da72ab8322beb9965d283f0485317d74700da5168`. Built ESM Worker `fa75bd8d2ee13db14ce66aec0ac0bb56998a56c0ed19aed0d7ddedbb35b43c9d`, 9,262,778 bytes. `npm run build && npm run validate` and final source/artifact exact test pass. No deployment by implementation agent.
