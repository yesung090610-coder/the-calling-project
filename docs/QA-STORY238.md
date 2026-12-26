# v238 · 에덴 정식 스토리 완성 검수

기준: 기존 사용자 승인 v237 (28b3c89313b31971a3fda1487aa4dd6a009d84ca). 사용자 B 전장 좌표, 5개 동료 GLB, 기존 17행동·v237 이동 경로・원래 카메라·지형・음향, 2D·진행·저장·보상 함수를 보존한다. 새 캐릭터/미디어/유료 크레딧/DB 변경 없음.

## 스토리 진입·결과·퇴장
- 정식 3D의 원래 누락: 1-1 “동산의 첫걸음”, 1-5 “열매 앞에서”, 첫 1-10 승리 “에덴의 동쪽” 기존 v130 성경 본문 요약/게임 각색 카드가 2D 전용 흐름에서만 열렸다.
- 기존 loading gate → 해당 첫 방문 원본 카드 → 닫기/건너뛰기 후에만 실제 3D iframe 준비·자동전투 시작. 중복/잠금/교차 탭/페이지 이탈·카드 실패 시 stale frame 방지. 이전 방문 상태와 다시 보기 그대로. 카드 표시의 기존 seen bit 저장만 유지하며 전투 자체는 저장하지 않는다.
- 최종 세 번째 웨이브에서 기존 판정과 보상 저장이 완료되고 실제 원본 renderer가 기존 결과를 나타낸 뒤, 동일 origin·nonce·seq 권위 연결의 resultShown 신호로 원본 에필로그를 한 번 표시. 조기 요청·패배·재도전은 에필로그나 보상을 새로 만들지 못한다.
- 원본 별 조건(승리/출전 전원 생존/기존 턴 제한), 이번 별과 최고 기록 표시. 기존 보상 문구와 실제 변화액을 한 번만 표시. 첫 1-10 +25골드/+50XP/+20말씀, 반복 지급 0. 1-1~1-9의 기존 해금 규칙 및 승리 보상 유지. 최종 1-10에 존재하지 않는 1-11 단추를 추가하지 않는다.

## 실제 보스 전장
- 1-10 W3의 원래 뱀+호위5명, 기존 실제 GLB·카메라·원래 위치와 2페이즈 뱀의 눈/비늘/균열을 사용한다. canonical phase 전환 접촉에 기존 '깊어지는 유혹' 제목을 보여주고 기존 주광/반구광/안개색/배경색을 점진적으로 낮춘다. 실제 최종 승리 타격에 기준 광량과 원래 숲 색을 복구한다. 패배에서는 복구하지 않는다. 원래 여호수아 태양 하늘 컷에는 원래 광량을 우선한다. 감소 동작 설정도 지원.
- canonical 발꿈치 물기/흙먼지 휩쓸기/선악과의 유혹, 게이지/중독/유혹 표식을 표시한다. 선악과 반격을 물기나 독안개로 거짓 표시하지 않는다: 기존 뱀의 비돌진 머리 자세만 재사용하고 독구름 생략, 원래 기술 차단에는 진짜 접촉을 표시하지 않는다. 원래 독 DOT와 원래 유혹 조준 변경/유일 표적 피해 감소의 판정을 보존한다. 실제 유혹된 동료의 조준 요청이 다른 적으로 변경될 때는 canonical이 제공한 기존 순서의 실제 좌표로 원본 공격 모션을 향하게 하되, 권위에는 사용자의 원래 요청을 보내서 엔진만 판정한다.
- actual native 1-10의 독립 삼중 시점 원본 프레임 데이터/텍스처 기반 오프라인 근사 이미지에서 첫 국면(15턴) 주광2.06·주변광1.34, 2페이즈(25턴) 1.3184/.938, 실제 27턴 정화 완료 2.06/1.34. 안개/배경 원상복구, 카메라 렌즈/배치/미디어 변경 없음. 실기기 게임 캡처나 FPS가 아님.

## 난이도 및 자동전투
기존 표시 레벨 1/2/4/6/7/9/10/12/13/15와 각 3웨이브×6개 몬스터, 원본 권장 전투력・스탯/장비/성장/별/보상은 그대로. 독립 9,080 seeded 합성 전투(3,200 전체 5인, 4,800 부분/재배열, 1,080 장비/훈련) 분석. 등레벨 5인 native AUTO 스테이지별 20/20 승리, 중앙값 1-1~1-9 13턴, 보스17턴. 1레벨 고정 1~7 20/20, 8은18/20, 9는16/20, 10은0/20. 보스 등레벨 5인 HP 88% vs 서로 다른 기존 2D 스킬의 43%: 기존 3D 광역 스킬이 유리한 것은 기록하되 전체 적 수치 강화 금지(부분 파티 과도 악화 방지).
- 공식 AUTO에서 마지막 생존 동료가 아론일 때 원래 허용된 지팡이/자신 보호막/회복을 판단해서 사용한다. 기존 기본기만 강제되어 수동 가능한 단독 흐름이 막혔던 오류를 보완. 독립 시뮬레이션 추가 8,400런의 정책 후보에서 권장레벨 단독 48/200→188/200, 보스 0/20→20/20; 실제 원래 모델 Lv15 보스 단독 15턴 패배→44턴 승리(HP23). 올 Lv1 후반 패배는 그대로. 독립 전장의 단독 기본기 정책, 전체 지원 스킬과 공격력/상태/보상 불변.
- 다인 보호의 실제 예고 표적 후보도 13,440 추가 동일 seed 비교. 일부 낮은 레벨 파티에 신규 패배가 발생하여 후보 모두 보류; 기존 다인 정책은 그대로. 더 어려운 3D 밸런스/특정 편성의 지원 정책은 별도 검토를 제안, 이번 기존 경제/난이도 숫자는 변경하지 않는다.

## 독립 실제 원본 경로 검수
- 23개 원본 native mount 비교(권장레벨 전 10스테이지 각 1×/2×, Lv13/Lv1 최종 및 2인 보스) canonical 기존 필드 모두 동일; 추가 표시 메타데이터만 제외. 기존 3웨이브/6역할 및 원래 레벨/HP/보상. 실제 Lv1 최종 26턴 패배 지급0. 기본기 최종 27개 기존 행동 레코드도 동일.
- 실제 27턴 기본기 보스: 유혹 게이지5, 원래 fruit 반격 및 Samson 표식/aria 표기, 게이지0. 2인 실제 charged skill 차단: 기존 게이지0, 유혹 없음/이전 독 DOT2 유지. 실제 Lv1 장비 혼합 삼손·여호수아·아론: Joshua 유혹, 요청 enemy4→실제 모션 enemy5, 원래 canonical 타격 enemy5 피해10 동일. 임의 목표 주입 없음.
- 300 real Story 전체/부분 행렬(1-1/1-10, 320/390/667/1146/1291px, 1×/2×): 4,816행동/172,771렌더 제출/667,545home 체크, 120,779 active 근접 root 체크 최소1.104915m. v237 대비 298/300 canonical 결과·턴·HP·진행·보상·기술 범위 동일, 전체 240순열 전부 동일. 두 의도된 마지막 아론 변경: 단독 1-10 17턴 패배→38턴 승리 HP18, 다윗+아론 34→39턴 패배(보상0). 290승/10패→291승/9패(신규 패배 0). 잘못 물기로 표시되던 fruit의 정상 기존 머리 모션 길이 때문에 일부 renderer 제출 수만 차이. 기존 17개 플레이어 기술의 정확한 타격 타임/음향 요청 및 효과 그룹·시점·프레임 34/34 동일.
- 정식 synthetic 1→10 연속 진입 실제 원본 카드 1·5, 30웨이브, 기존 10개 정식 판정 저장+2 원본 seen 메타데이터 저장만, 별 마스크7(3별)씩, 최종 보상 변화 +25/+50/+20 한 번. 1-10 첫 에필로그 결과 표시 후 한 번, 재생성/재클리어 추가 지급 없음. Lv1 최종 패배/리트라이/2D fallback, 종료 확인 거절(같은 frame/turn)·동의(폐기), 편성 북마크 session-only/실제 CTA 동일 turn0 재도전/old wire 차단 통과.
- 독립 3D 원본 390/2×/1-10 4165시점 checksum 8bf8f7aba01b991590798e0f4430476a0414d516db8c4eebca75a6b1345abeae 동일. 기존 2D 원본 sim-edenClassic238 360조건×5seed=1,800런 v237 대비 JSON byte 동일 d503675a28e8970ae68b5c5cfa36885bcf7a3c16bbb633681e7003d7f89cc8ce; 2D stage/phase/story/retry + old kernel/30 rollout, 원본 159 여리고/파편36/먼지22 및 카메라/돌 행렬 오차0·소리 시간 동일. 36 진입 + 실제 built Worker HTML/JS source bytes + 107 원래 미디어 인덱스 보존 + DB 바인딩 접근 0.

## 재현 및 한계
모든 계정, 레벨, 장비, 저장 값은 독립 합성 메모리 데이터. 테스트 과정에 실제 계정 데이터/세이브/네트워크/결제 없음. 실제 WebGL GPU 브라우저, iPhone/PC 기기 FPS·발열·음향 청취 미검증; local Chromium에서 실제 브라우저 실행 파일이 없어 실패. 실제 원본 스킨/장면/행렬/조명을 native CPU renderer 제출 경계에서 추적, 오프라인 원래 텍스처 렌더는 근사 화면이며 실제 라이브 화면이 아님.

    npm run build && npm run validate
    node pilot/test-entry223.mjs
    node pilot/test-entryWorker234.mjs
    node scripts/test-edenStoryRoutes231.mjs
    node pilot/test-jerichoSourceIdentity234.mjs
    EDEN_SOURCE=. QA_OUT=storygate238.json node scripts/storyGate238.mjs
    EDEN_SOURCE=. SEEDS=20 DECKS=full POLICIES=native,classic,basic,manual OFFSETS=-2,0,2,all1 JSON_OUT=balance238.json node scripts/balance238.mjs
    ABILITY_LEVEL237=15 MOUNT_OUT238=basic238.json node pilot/test-balanceMounted238.mjs 390 2 10 basic
    LINE235='[null,null,null,null,28]' ABILITY_LEVEL237=15 MOUNT_OUT238=solo238.json node pilot/test-balanceMounted238.mjs 390 2 10 auto
    LINE235='[26,null,4,null,28]' AUDIT_GEAR238=1 AUDIT_SEED238=1013904226 ABILITY_LEVEL237=1 MOUNT_OUT238=redirect238.json node pilot/test-balanceMounted238.mjs 390 2 10 auto
    node pilot/test-edenFinale238.mjs && node pilot/test-soloAuto238.mjs
    QA_WORKERS235=5 python pilot/test-formationMatrix235.py
    node scripts/test-eden-story130.cjs && node scripts/test-eden-phase128.cjs
    node pilot/test-officialSafety234.mjs && node pilot/test-officialSettlement234.mjs

v237 기준을 별도 checkout하여 동일한 EDEN_SOURCE 또는 MOBILE_SOURCE229 로 실행 후 비교. node scripts/compareStory238.mjs baseline-basic.json basic238.json 은 새 표시 메타데이터만 제외한 실제 canonical record를 검사한다. 과거 대안 AUTO 정책 실험은 QA 스크립트에서만 존재하고 게임에 포함하지 않는다.
원본 v237 이동경로 파일 SHA a5d4a052bdaac2e63ca2f442cb084a0dc6f00e55aed41bdcb23632797a8b02c2, 삼손 파일 SHA a1a397edbfd4c8d3e04ba7dfa9b5aeaa71c9c6c41e6f4ed584c920bff97cbca0 완전 동일. 기존 개발 서버에 검수된 후보만 배포할 예정이며, 이 기록 자체는 실제 서버 반영을 보증하지 않는다.
