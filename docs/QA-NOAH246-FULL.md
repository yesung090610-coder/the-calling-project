# v246 노아 SSR · 정식 3D 에덴 4기술 후보

사용자 승인 기존 노아 ID11 SSR 승격과 신규 실제 3D 전투. 기존 다섯 동료, 원본 Story/2D, 지도, 저장/레벨업/경제·소환 알고리즘·보스 보호 규칙 유지. SSR 등급 풀에 노아 추가는 승인된 승격 효과. 지원 6종 중 최대 5명, 원래 슬롯. 공식 release246의 동일 nonce-bound Story 브리지. 지원하지 않는 편성이나 WebGL이면 원래 2D로 안전 복귀.

- 물결의 일격: 실제 노아 손→기존 대상 소켓. 기준 피해14, .98초/1.56초.
- 창조의 분노: 실제 지형 홍수 수위, 전면 파도·거품·비. 생존 유닛 발 수위 .497–.649m. 적 반격 −25%, 생존 아군 각 보호막4, 실제 반격 두 번; 직접 피해 없음. 1.52초/2.90초.
- 구원의 방주: 창세기 6:14–16 300:50:30 규빗 비율(0.45m 가정), 실제 135×22.5×13.5m 방주(고정 ramp 포함 너비25.775m), 실제 원본 아홉 부재 조립. 전면 완전 프레이밍 후 출입문과 2.39m 노아 배율 비교. 3.35초 개인 보호막8/반격 두 번, 직접 피해 없음. 더 큰 자기 보호막 유지, 중첩 없음, 기존 약화 유지. 총4.15초.
- 방주의 대행진: 승인 실제 사자/황소/코끼리 GLB 각각 2마리(어깨1.15/1.70/3.20m). 원본 모델과 가중치 보호, 실제 개별 스켈레톤, 발 지지·몸무게·머리/코 공격 자세. 문 개방→같은 월드 물리 ramp→사자, 황소, 코끼리 두 마리씩 순차 이동→원본 arena. 크기 기반 경로·회피, 실제 원래 카메라 방향 일시 확대/정상 복귀. 시각 공격 여섯번은 실제 메쉬 접촉 시각에 원래 대상 피격 동작/흙먼지, 코끼리 충격에만 제한 camera impulse. 단 한 번 canonical 광역 피해 7.45초/총8.30초, 기준22. 같은 적 중복 피해 없음, 생존 공격 가능 적만(보호된 뱀 제외). 동료 상세에 성경 일화와 게임 각색 구별.
- 승인 받은 GLB만 이용. 음악/기존 음원 무변경, 새 오디오 생성/외부 음악 가져오기 없음. 노아 신규 연출 별도 음향 없이 구현.

## 표적 검수 (사용자 요구에 따라 대규모 반복 없음)
- 실제 native 원본 Story authority, 390 및1280, 1×2× 1-10 실제 24 행동/3 wave 승리, 전체 event/state trace 동일. 기존 보상 처리, 실제 보호막 흡수 관측. 기존 5명 390/2× 1-1 단일 canary 이전/이후 출력 literal byte-identical (13 행동 승리).
- 각 개별 Noah 4기술 실제 native contact 관측. 1-10 W1 네 적 생존: 6마리 시각 공격, 4개 direct damage 각 한번; 1×2× authority trace exact. 최종 실제 W3 18번째 행동: 살아 있는 호위3명 각 한번 피해, 보호된 뱀 미타격. 최종 W3 사자·황소·코끼리 여섯 공격 실제 짝 메쉬 점 사이 거리 .24–1.86cm.
- 실제 조립/카메라 bounds: wide NDC max .8493/.8351 mobile/PC; door/Noah .6761/.7684; 원래 lens/scene 복귀 exact. Flood 137925 pose vertex samples 및 실제 field surface. 독립 quadruped module cfa8ec193c899bea98d3d9dbc0482520c45a78fb; 432 frame sample, 1728 weighted sole observations, 18 contact witnesses. 작은 국소 신장 및 동물끼리 교차 없는 전수 보장은 하지 않는다. 원본 GLB CPU 오프라인 실제 정지 프레임; 실기기 WebGL/FPS/음향 미측정.
- 재현: pilot/test-noahBattlePhase246.mjs, pilot/test-noahArk246.mjs, pilot/test-noahFloodRules246.mjs, pilot/test-noahFloodPose246.mjs, pilot/test-noahQuadruped246.mjs, pilot/test-noahMedia246.mjs. 실제 계정/production 접근 없음.
- 빌드: ESBUILD=./node_modules/.bin/esbuild bash pilot/build.sh && ESBUILD=./node_modules/.bin/esbuild bash pilot/build-companion230.sh && CALLING_STORY245_R2_VERIFIED=1 npm run build && npm run validate. Existing 128 immutable binary metadata, Worker API exact. Five new GLB source SHA/size, HEAD write0, first GET seed once, subsequent verified R2 byte-match, POST405 in memory. Transitional worker 25,543,095 bytes SHA a34735e36b680157ccbe58c41db6efcb6932dce68de8851ff17d17e74e61618a. Only after parent verifies full exact real same-site GETs for five assets: add CALLING_NOAH246_R2_VERIFIED=1 at build. Future cutover synthetic stored GET/HEAD verified and absent asset503/no writes; 9,588,563 bytes SHA d80159f44060618e561073a00b6123a2e4462746964459547a67c26a3d3635a6. No deployment/real R2 write by implementation agent.
