# v241 · 불꽃의 용사 UI 통일 1단계

## 승인된 범위와 실제 게임 경로
기존 v240 예루살렘 로비의 선택 A/#5 불꽃의 용사 디자인(남색·금색 다면 보석 프레임, 진홍 주요 조작, 실제 재화와 원래 캐릭터)을 동료의 전당, 실제 동료 상세, 출전 덱, 장비/성경 장비 강화, 동료 장비에 적용한다. 게임 홈·다른 화면·정식 전투 UI 변화 없음. 기존 메인 `go(11/4/12)`, 실제 `openPage(12)`과 `launch59('gear')`의 원래 게임 캔버스에 모두 연결되며 별도의 플레이 미리보기나 대체 데이터가 아니다.

- 동료 도감 32명의 원래 순서와 `inspect24` 및 역할 필터를 유지한다. 도감/보유 동료/업적·칭호 탭으로 원래 중복 세로 구성을 분리하고 보유 동료 관리, 일괄합성, 예전 6성·일괄 합성 시연 및 성장/칭호/편성 함수에 연결한다. 실제 편성, 레벨, 별/등급, 영입 여부, 친밀도, 강화 재료를 표시한다. 기존 5개 GLB 정지 렌더(v240)가 존재할 때 재사용, 6성 특수 원화와 기타 미지원 동료/이미지 실패 원래 그림 보존. 새로운 모델·그림·음악 다운로드/생성 없음.
- 실제 지원 동료 5종 상세: 원래 `viewSignature`, `mountCompanionViewer230`, canvas 드래그/방향키/복귀/3D 동작 보기/오류·닫기·재시도 lifecycle 및 원래 판정·기술 설명 유지. 읽기 쉬운 화면, 실제 canvas의 0 stacking과 명시된 host/조작부 분리. 3D 불가/로딩일 때 원래 GLB 정지 렌더를 화면에 맞춰 사용하고 이미지 실패시 원래 2D 그림 유지(각성/6성 등 기존 원화 유지). 정지 렌더를 실제 WebGL로 표시하지 않는다.
- 장비: 원래 `bag`, `pickGear`, `temper`, `equipAt`, `relicPanel`, `changeSacred`, `switchBook`의 실제 markup/처리를 재사용하며 중복 헤더 정돈, 장비 탭·분류·정렬/비교·실제 강화 게이지·주요 강화 버튼 및 동료 장비 바로가기. 성경 세트 정보는 기존 내용 그대로 접어서 볼 수 있다. 모든 실제 슬롯/잠금/강화 비용·소유자 이관 규칙 그대로.
- 실제 `world59`의 동료 장비/편성/관련 도감/장비 캔버스 분기만 새 실제 CSS-px responsive painter를 적용한다. 전2/후3 각 슬롯 캐노니컬 identity, 선택·이동/교환·제거/실제 연습 전투, 장비 여섯 슬롯·재고/페이징·착용/이전/해제·여섯 실제 bonus 값. 실 canvas 그림 위의 투명한 HTML 버튼은 원래 action rectangle의 동일 함수이며 키보드/화면 읽기/확인/포커스/종료 cleanup을 보장한다. 캔버스가 닫히면 스크롤락 Auto 제거; 종래 다른 menu/market/timer painter 원래 그대로. 기존 이미지/템포/결과의 새로운 오디오나 룰 생성 없음.
- 홈페이지(v240), 간편 모드의 기존 본문 HTML/규칙, 미변경 영역 frame은 이전 함수로 위임. 다른 메뉴로 직접 이동 가능한 원래 경로와 기존 상태·빠른 이동 패널을 유지한다. 사용자의 실제 저장값/계정/DB에서 거래하지 않았다. QA 모두 합성 값.

## 정식 3D와 데이터 불변
base `5e1f7726e4d756d220fee4b46f18a5de7630b0f7` v240. 실제 기존 binary 115개 metadata/bytes 전부 일치. 새 binary 0. 기존 font v240 OFL 라이선스 및 subset 재사용, 새 고정 한글 234/234 포함. 기존 static text 응답 중 main index와 명시된 world59 UI 훅 외 모두 byte 그대로다. `scripts/build-edenStoryKernel229.mjs`는 실제 main world59 화면 표시 훅만 synthetic kernel extraction에서 원래 문장으로 복원하고 v240 trimmed source SHA256 `b89ca5a18d75ba750fe7582c3e8dfeaea3c04fe73b43bdf894547a9ba8f1e26c`와 일치해야 build 진행. 원래 전투 kernel 최종 SHA `4d908ca15b3ebbf207a18f5a24fbd93e7fd331e9559773f119798abeb8a69b86`, 3D battle JS `42d71af5f9064c2c1845c61becbae9f3dd228a745ad2516d7e7bcdcc59ebb3e6`, 기존 3D detail viewer 및 원본 GLB, audio 실제 source 변경 없음.

## 자동 검수 재현
```sh
npm run build && npm run validate
node scripts/test-flamePanels241.mjs # BASELINE241에 v240 checkout 지정 가능
node scripts/test-flameCanvas241.mjs
node scripts/test-lobby240.mjs
node scripts/test59.cjs
node scripts/test60.cjs # legacy coordinate fallback + 실제 새 native canvas tests
node scripts/test-reward-growth.cjs
node scripts/test-companion230.cjs
node pilot/test-companionViewer230.mjs
node pilot/test-companionPreview230.mjs
node pilot/test-officialSafety234.mjs
node scripts/storyGate239.mjs
node scripts/test-edenStoryRoutes231.mjs
node pilot/test-entryWorker234.mjs
node pilot/test-jerichoSourceIdentity234.mjs
```
- actual classic app v240/v241 독립 synthetic realm: 동일 상태·19 기존 실제 기능/거래 호출(성장, 합성+stale, 무기, 강화/장착/해제, 성경 장비 강화/장착/해제, 동료 장비 이전/해제/액세서리, 슬롯/프리셋) snapshot 및 save checkpoint 모두 exact. 구 UI 버튼 action set, 32개 도감 canonical ID, 96개 실제 상세 탭/27개 미지원 기존 HTML 동일(동적 SVG id 정규화, 기존 sigCache 같은 입력), 간편모드 본문/다른 모든 frame 동일, 준비 상태 렌더 읽기 전용.
- 실제 new canvas 84 native layout, 1,556 실제 action rect 최소44px/화면 밖/겹침0, original art caching 안정, 페이지/크기/reopen 및 keyboard trap/Escape/lock/context lost cleanup, 실제 canonical 교환/해제·장비 transfer/unequip & 기존 practice fight 원래 함수 이용. 원래 좌표 고정 `test60.cjs`는 legacy painter fallback을 먼저 검사하고 새 실제 native canvas harness를 호출. v240부터 가짜 DOM가 존재하지 않는 lobby alert 노드를 반환하던 `test59.cjs` fixture 오류만 정정; 원래 시장/장비/잠금/저장 test 유지.
- 원본 실제 3D 모델 별 5 rigs 253,008 orbit projection samples 및 490,048 actual joints/prop preview projection, max extent .9204, 원본 시전 pose 및 lifecycle 15번 rapid 3D→3D→legacy, stale async/abort/close 검수.
- 정식 1-1~1-10 연속 30 waves, 기존 최초 보상 25G/50XP/20말씀 한 번, repeat best star, exit/retry/replay/stale/fallback; 26 원래 여리고 source/effect checks, 기존 Story routes/백엔드 없는 Worker 응답 모두 PASS.

## 독립 브라우저 실제 baseline과 후보 검수
독립 agent는 실제 v240와 새 v241의 native index/CSS/JS 및 실제 게임 버튼/화면을 지원되는 로컬 synthetic browser fixture에서 비교했다. 합성 보유 6/32, 출전 5명, 실제 synthetic Lv12, 12,450G/320말씀/7강화석/16 inventory. Managed Chrome WebGL unavailable, 실제 모델 GPU/FPS/스피커/아이폰에서 measured 아님. 스크린샷 실제 브라우저에서 확인, fake GPU 결과/파일 없음.

| viewport | v240 첫 도감 카드를 보기 전 y | v241 개선 y | v240 detail tab y | v241 detail tab 위치 |
|---|---:|---:|---:|---:|
|320×568|655|327|653|461–512|
|390×844|617|380|776|554–605|
|667×375|546|242|552|271–318|
|1280×894|642|468|723|599–646|

- 신규 실제 동료 화면 original 32명/role0=15 role1=9 role2=8, 보유 6, 업적7, 미영입 growth lock, 실제 3종 level/merge/forge baseline과 전 state 동일. 390 실제 지원 5명 fallback 전신이 host 안에 들어가며, 320/390/667/1280 탭이 첫 화면 보임. 390, PC 주요 성장·합성 버튼이 실제 첫 화면에서 보인다. 원본 3D WebGL 불가 경로 실제 안내가 표시된다.
- 신규 실제 덱/동료 장비 320/390/667/1280: 기존 15px 불필요 scrollbar 없이 정확한 viewport, 모든 action ≥44px/겹침·화면 밖0. 실제 320 deck 교체·자리 비우기, PC 장비 이전 및 해제의 동일 기록/재화. 실제 상세 경로로 이동하면 overflow 복원.
- 신규 실제 armory 390의 기존 y459–823 focus/고정 dock이 기존 강화 버튼을 가리던 문제 해결, 장비 선택 후 강화·장착 및 성경 장비 upgrade 각 원래 전체 상태와 수치 동일, catalog +15 미리보기 비변경. 상태 빠른 이동 기존 native rails 실제 표시·닫기.
- Synthetic CSS live host canary는 실제 native dialog의 모형 host에 임시 canvas를 넣어(컨텍스트 없음) opacity, positive z=0 및 중앙 hit test를 측정하고 제거했다. 원래 3D control, reset 및 close 접근성/host rect 확인. 실제 GPU 렌더라는 뜻은 아니다.
- 모든 실제 브라우저 테스트는 synthetic memory state, no API POST/real save/real audio. 초기 preboot 의존성 경고는 원래 fixture에도 존재했고 준비 이후 오류0.

### 최종 브라우저 게이트
최종 DOM CSS `fedc9d51bc47f4b32b35d7e721b33f694cf326a5c8368af51776fe821ec53d90`, JS `dc67ee51ea2d058a44ce0095410e5bd9217b5ff591b616a73e059a7f1cef0229`. 최종 canvas JS `dd55c54d6001686ed61ea5c73118ceb1025c88c11c0695881df1efa5998096f5`, CSS `a1a0e057d6807664386981ef42ba2867b8f365b20518d2c97bcbb13fa3e113ba`, world59 `1cac3d54619cc79c5ebff2954f83edd57ae14e2c944aac77663ec1c6531805a0`.
- 최종 PC 1280×894 강화 끝 y740 vs 고정 dock y819 (79px 간격), 320 끝404 vs dock498, 360 끝451 vs dock730, 768 tablet 끝778 vs dock949. 모든 강화/해제·하단 버튼 ≥44. PC 장비 12개와 실제 강화 조작 첫 화면, 320 첫 카드 y469부터 보임. 복잡한 작은 가로 화면은 정상 스크롤로 나머지 접근.
- 추가 실제 360×800/768×1024 도감 32명·55개 이상 보이는 control all ≥44, 첫 행 전체, 실제 상세 full-body 및 성장/합성 접근. 최종 667×375 CSS synthetic geometry (실제 WebGL 아님) host canvas bottom188.25, control 시작196.25, 8px 간격, 실제 hit test 및 reset/close 확인. 원래 3D 불가 안내 복구.
- 독립 actual browser final release gate PASS. 사용자 검토용 실제 메인 synthetic 비교 탭 별도로 제공 가능. 실제 장치 GPU/FPS는 이 결과에 포함하지 않는다.
- 실제 일괄합성 확인창 synthetic 2명/3장 → 취소, 보유 탭의 6성 미리보기 및 일괄연출 미리보기 → 확인. 기존 ledger/장비/골드/말씀/강화석/party/line/power 전체 snapshot 동일. API 쓰기0/boot 이후 오류0.
- 최종 로컬 Worker SHA256 `0e68cadd5ef4089945356a222c988a2b2e3b9b57202389eb9a5cba81df1234c1` (9,200,935 bytes), main index `8b5b04bd014e7fea78d4935df38b32e3f8ba5cba6d763194c92be6d30c2f37c9`. 정확한 source로 독립 release gate PASS.
