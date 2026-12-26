# v239 · 에덴 정식 3D 모바일 성능·조작 검수

기준: 검수된 v238 (bcda1c2cad33a29acccdf2c8762b4f640acb5334). 사용자 승인 B 진형, 원본 5인/6적 모델・텍스처・카메라・지형・17개 스킬/타격/음향・보스/스토리/보상 및 2D 안전 대체를 유지한다. 다음 v240 로비 UI A 시네마틱 목업은 별도 선택 작업이며 이번 전장 성능 수정과 섞지 않음.

## 실제 병목과 정확한 계산 개선
- v237 충돌 방지 경로 후보(171개 이상)의 거리/수치 점수는 유지. 후보 임시 점 객체와 삼각함수 기저를 재사용하고 실제 점유 비용이 이미 더 나쁘면 비음수 비용 합산을 안전하게 중지한다. 기존 stable sort의 첫 최소/동점 규칙과 정확한 원래 후보 수/선택 유지.
- 다윗・여호수아 기존 직선/곡선 후보의 반복 불변 직선 거리/삼각함수와 임시 Vector3 중복 제거. 거리 계산은 제곱 거리로 명백히 더 먼 값만 제외하고 원래 Math.hypot으로 최소/근접 동점 결정.
- 기존 Three.js skin sparse 검사에 사용되는 bone-world×inverse-bind 행렬을 같은 pose 내에서 한 번만 계산. 원래 Double 정밀도 bind-space 위치와 vertex weight/int index를 변하지 않는 버퍼별로 재사용; pose는 매번 최신. morph/custom/변경된 attribute/bind 정보에는 원래 방법 적용 또는 캐시 무효화. 모델/텍스처/스켈레톤/실제 샘플 수 및 collision acceptance 감소 없음. 공식 삼손 이동 및 대기・피격・승패 모션 중 조상 행렬 조회와 최종 단일 전체 전파로 완전히 같은 pose를 계산. 마지막 대기/피격/승패 추가 정리의 실제 486 pose 전체 root/bone/mesh local·world 행렬 및 boneMatrices 정확히 동일. 3회×1,800회 단위 동작 microbenchmark의 피격 중앙188.09→113.45ms(-39.7%), 승패115.94→64.60ms(-44.3%), 대기51.01→45.76ms. 이는 동작 함수 반복 계산 시간이지 화면 FPS가 아니다.
- 단위: 10개 원래 GLB 50 pose, 실제 30,390 정점 기존 Three API 결과 정확히 일치; 100,000 거리 scan 정확히 일치. 원래 경로 직접 810/810 benchmark route metadata와 독립 324 posed mesh 전체 경로 JSON 일치. GPU 리듀스/Lod/텍스처/프레임률 인위적 하향 없음.

### 메인 스레드 작업 실측 (Node CPU 렌더 경계/실장치 FPS 아님)
동일 드라이버, 1-1 W1 / 1-10 W1 / 1-10 W3에서 합법 3 melee ×5 출발 슬롯 ×6 목표, 장면마다 정확히 90번, 각 버전 3회 교차 총 810 begin. 벽시계 고해상도 타이밍: 전체 중앙 4.722→2.626 ms, p95 38.379→23.961 ms (-37.6%), 평균11.291→6.597 ms. 33.333ms 초과64→17 (-73.4%); 보스 p95 42.808→20.696 ms. main thread CPU 계측 p95 39.481→23.997 ms (호스트 약4ms 계측 해상도). 최악112.644→95.908 ms로 드문 stall은 아직 가능; 모든 프레임 보장 또는 실제 휴대폰 FPS 주장은 아님. 모든 810 대응 경로 지표 일치. 독립 별도 270번 무거운 다른 시험 없이 교차 재측정 p95 37.22→19.53ms(-47.5%), 33.3ms 초과17→3. direct begin 알고리즘은 그 뒤 대기 자세/숨은 label 최적화에서 수정되지 않았다.
- 1-1 p95 35.525→23.961, 1-10 W1 34.436→27.654, W3 42.808→20.696 ms.
- 삼손 p95 54.096→33.835, 다윗16.919→8.164, 여호수아18.056→8.800 ms.
- 최종 보스 기본기 3개 전체 native canary(390 1×/2× 및 667 2×), 각 버전 8,982 실제 CPU callback: wall 중앙0.698→0.669ms, p95 1.836→1.861ms(약0.025ms 차이), 최악30.225→27.779ms. 전체 canonical state/HP/결과 JSON 정확히 동일. 평상시 callback 시간은 비슷하고 공격 개시의 병목 개선이 주요 결과이며, 모든 렌더가 빨라졌다고 주장하지 않음.
- 빌드, 원래 미디어 및 실제 브라우저/GL 렌더 경험과 다른 측정. 서버/네트워크/기기 GPU/발열/스피커 성능을 추정하지 않는다.

## 터치/배치 결함과 수정
실제 Chrome에서 v238 320px W1 4턴의 서로 겹친 적 HP pseudo 44px hitbox 문제 재현. 화면의 A 적 칩 안쪽을 눌러도 실제 B 적을 선택하는 잘못된 hit-test(같은 후보 영역 561 샘플 중 wrong27, 원래 칩 내부11). v239 실제 같은 native snapshot을 CSS fixture에 적용했을 때 0 wrong. 원래 시각 칩 너비67/높이27·실제44px 선택 영역 그대로.
- 공식 Story HP 계산에 살아 있는 선택 가능 적의 실제 centered44px hit 영역을 예약하고 disabled pseudo의 미사용 외부 hit 영역 제거. 가로/세로/상태이상 badge와 원래 cast/target 법칙 유지.
- 667×375 보스 phase2 배너의 실제 native rect가 HP 표시를 덮던 것도 원래 배너/하단 상태/스킬 패널 실제 bounding rect를 장애물로 지정. 최초/화면 변경/ResizeObserver/HUD 변경 때만 측정, 매 프레임 강제 DOM layout read 없음. 이미 숨겨진 KO/미출전 HP 표시는 보이는 HP를 방해하지 않으며 이전처럼 버려지는 투영/검색/DOM transform은 하지 않는다. 다시 나타나는 프레임에는 전 필드 즉시 갱신. 기존 카메라 및 각 스킬 cut 원본 그대로.
- 독립 실제 shipped CSS 및 native HUD 모듈의 Chrome 32 viewport×상태: 320×568/360×800/390×844/667×375, 정상/아론/여호수아/보스/fruit/phase2/win/loss. 주요 조작 타겟 ≥44, 프레임/패널 겹침 없음. 이것은 실제 CSS/DOM fixture 및 hit-test(실제 WebGL 게임 픽셀은 아님).

## 화면 회전, 일시정지, 종료 자원
- 기존 DPR min(2,devicePixelRatio,sqrt(1900000/(w*h)))과 정확한 draw buffer 크기를 보존. 중복 동일 viewport 요청 무시, 기존 두 번 버퍼를 clear/resize하던 setPixelRatio+setSize 대신 동일 결과의 setDrawingBufferSize 한 번. 7 변경/14 요청에서 할당7회, projection 6회.
- 1×/2× pause/hidden/BFCache와 결과 화면의 loop 0 유지. 표시 중 회전/크기 변경에만 실제 현재 pose를 갱신하는 정적 1 RAF, 숨긴 중 회전은 복귀 이후 한 장만. clock/turn/HP/권위 호출/보상/효과 재시작 없이, 이벤트 겹침・stale/중복 RAF 무효화.
- 공식 전장 터치 중 primary 포인터/캡처/취소/실제 canvas rect를 구분; 두 번째 손가락이나 캡처 종료가 첫 포인터 조준을 훔치지 않는다. 390×844 2× 실제 native mesh raycast 탭(테스트 canvas 좌표 left7/top11 offset)과 다중 포인터/캡처 이탈 검수 통과. 나머지 기존 조작/타겟팅 법칙 그대로.
- 공식 child iframe 폐기전 parent authority를 먼저 무효화, 같은 iframe의 presentation-only dispose 호출. 기존 실제 저장/보상 처리 불변. child는 pending load 중단, 동료/전장·오디오/프레임/관찰자 해제, renderer.dispose()/forceContextLoss 시도. 의도적 context loss를 실패 화면/재시도 처리하지 않는다. 동일 버퍼로 복귀 가능한 direct BFCache를 폐기하지 않는다. 실제 중단 중의 네트워크 전송 취소를 보장하지 않음(기존 진행 중 2개 GLTF 요청은 완료될 수 있으나 새 작업/전장 mount 없음).
- 실제 합성 main bridge exit/restart/fallback/pagehide/lock 5경로에서 권위 stale 확인 후 child cleanup 각1, 지급/추가 저장0; BFCache/예외 시 finally 정리/대기 요청7개 취소, 기존 앞 요청2개만 완료.

## 독립 실제 native 결과
- 법적 270 full +54 partial 실제 pose 경로, 42,876 frames/1,080 exact envelope 검사에서 v238 기존 전체 JSON(실제 triangle 교차/피격 위치/루트/접촉/타임/HP/pose) 동일. v237에서 줄인 충돌 수치, 원래 잔여 교차까지 동일: 신설 교차 경로 0. 기존 특정 무기/신체 접촉을 '완전 제거'한 것으로 설명하지 않는다.
- 16 실제 native 4화면×1-1/1-10×1×/2×, 32,200 renderer submissions/32,216 update, per-frame clock/HP/root/state fingerprint 및 canonical initial/action/event/terminal/settlement/bridge calls/lighting 동일. v238 잘못 겹친 터치 1,689 ready frames 및 phase 배너 HP 가림123→모두0. 시각 HP 서로/여백/하단 패널 간 교차0. 대당 DOM layout rect 측정128~161회(대표 2x)로 매 프레임 측정 아님. 320 정상・667 보스 pause/hidden/terminal rotate 각각 한 장 렌더, clock/update/authority 호출 변화0. 종료 frame이 정확히 park되는 틱의 회전 버퍼 clear 경쟁도 정적 1장 보장. 현재 회전된 innerWidth/Height로 실제 native 투영을 검사한 추가 두 전투 3,865 renderer 제출에서 화면 밖/HP/터치/패널/배너 교차0. GPU 없는 실제 원본 Three 모델/scene 제출 경계.
- 17 기존 기술×1×/2× 34/34 완전 JSON 일치(기존 canonical 이벤트/HP/고정 접촉/시전 시간・최초 피격 시점/원래 오디오 호출과 상대 타임/키/속도・효과 이름/수량/프레임/타이밍 모두 같음).
- 전체 300 실제 정식 전투 행렬(120 full 순열 ×2 스테이지+60 부분, 320/390/667/1146/1291 및 1×/2×) v238과 모든 레코드 300/300 exact. 291승/9패, 4,816행동, 172,771 renderer submissions, 667,545 home, 120,779 active 근접 체크 최소1.104915m, 정지 최소1.47299m.
- 실제 1-1→1-10 연속 30wave, 2 원본 seen+10 settlement saves, 최종 +25G/+50XP/+20말씀 한 번(동일 user save가 아닌 합성 계정). 패배/리플레이/퇴장거절·동의/편성/2D fallback 기존 값 유지. Standalone 390/2×/1-10 4165 실제 frame boundary fingerprint 8bf8f7aba01b991590798e0f4430476a0414d516db8c4eebca75a6b1345abeae 정확히 유지. 새 미디어/스킬/실제 계정/DB/유료 자원/GitHub 변경 없음.

## 재현
    ESBUILD=./node_modules/.bin/esbuild bash pilot/build.sh && npm run build && npm run validate
    node pilot/test-geometryWork239.mjs
    BASELINE239=../v238-release node pilot/test-samsonPose239.mjs
    node pilot/test-viewport239.mjs
    node pilot/test-retire239.mjs
    node pilot/test-mobileFrame229.mjs
    node pilot/test-entry223.mjs && node pilot/test-entryWorker234.mjs
    node scripts/test-edenStoryRoutes231.mjs && node pilot/test-jerichoSourceIdentity234.mjs
    node pilot/test-mobileScene229.mjs
    node pilot/test-officialSafety234.mjs && node pilot/test-officialSettlement234.mjs
    EDEN_SOURCE=. node scripts/storyGate239.mjs
    FREEZE_QA239=1 RESIZE_QA239=1 RACE_RESIZE239=1 ABILITY_LEVEL237=15 node pilot/test-mobilePerformance239.mjs 667 1 10 auto
    POINTER_QA239=1 ABILITY_LEVEL237=1 node pilot/test-mobilePerformance239.mjs 390 2 1 auto
    QA_WORKERS235=4 python pilot/test-formationMatrix235.py
    AUDIT_LEGAL237=1 AUDIT_OUT237=normal239.json node pilot/test-planLatency237.mjs 1 60
    AUDIT_LEGAL237=1 PATH_BOSS_WAVE236=1 AUDIT_OUT237=boss239.json node pilot/test-planLatency237.mjs 10 60
    AUDIT_LEGAL237=1 AUDIT_OUT237=triangles239.json node pilot/test-motionContact237.mjs 1 60
    PERF239=frame239.json ABILITY_LEVEL237=15 MOUNT_OUT238=basic239.json node pilot/test-balanceMounted238.mjs 390 2 10 basic
위 비교용 별도 정확한 v238 checkout을 MOBILE_SOURCE229로 지정. 원래 음악/모델/이미지 바이너리 107개 media index와 기존 저장/권위/엔진 로직 그대로. 실제 브라우저 CSS/DOM은 확인했으나 실기기 WebGL GPU 픽셀/물리 iPhone・PC FPS・발열/스피커 청취는 확인하지 못했다. 정확한 build 후보와 같은 기존 개발자 서버 배포는 별도 확인한다.
