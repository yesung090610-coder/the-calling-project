# 엘리야 v247 1단계 로컬 검수 · 2026-12-25

> 후속 네 번째 기술의 별도 검수: [최종 궁극기 검수](ELIJAH247-ULTIMATE.md).

기준 커밋: `eec94f9cd2caec12414fce49a074760ff8618220`. 범위는 기존 ID 18 SSR의 승인 3D 모델, 기본 공격과 두 기술이다. 궁극기는 실제 불말·불수레 모델이 없어 잠겨 있다. 기존 개발 서버에는 올리지 않았다. 게임 수치는 로컬 후보값이다. 게임 규칙과 궁극기 명세는 [설계 문서](ELIJAH247-CHAPTER2.md)에 있다.

## 실제 게임 화면

별도 게임이나 영상으로 대체하지 않고 원본 게임의 스토리 지도에서 에덴 입장 버튼을 눌러 3D 전투를 열었다. 독립 브라우저의 합성 계정이며 모든 요청은 로컬 파일에서 재생했다. 버튼 클릭으로 기술을 발동하고, 화면 캡처 때만 실제 렌더 직후 프레임을 멈췄다. 데이터베이스·실제 지갑·운영 계정·서버 저장에는 요청하지 않았다.

- Chromium + ANGLE SwiftShader의 **실제 WebGL 2**: 390×844 엘리야 단독(빈 자리 네 칸), 1280×850 노아 포함 다섯 명. 모바일에서 세 종류 모두 캡처. 모델, 자기 얼굴 아이콘, 실제 지팡이, 비어 있는 동료 자리, 여섯 적과 세 버튼 확인.
- 같은 원본 동료 상세에서 모델 진입·기존 2D 전환도 별도 검수. 외부 주소나 로컬 플래그 없는 엘리야 편성은 공개 3D를 켜지 않는다. 개발판의 기술 세 개는 기존 2D 복원력과 다르므로 라벨을 분리했다.
- 소프트웨어 GPU 검수이므로 물리 iPhone Safari·Android 기기의 FPS/발열, 기기 스피커, 실제 서비스 보상 트랜잭션을 확인했다는 뜻이 아니다. 궁극기 품질 및 네 기술을 모두 쓴 종합 밸런스도 확인 전이다.
- 첫 실화면에서 사라져야 할 동료의 장비가 보이던 문제를 수정해 재촬영했다. 기존 클래식 자동 공격에서 상태가 준비되기 전 최초 타이머가 실행될 수 있는 오류도 초기화 가드로 수정했다.

## 최소 대표 전투·모델 검수

|검사|결과|
|---|---|
|일반 1-1: 엘리야 단독, 390px 1× / 1280px 2×|각 6턴, W1→W2에서 세 동작 관찰. 양쪽의 행동·목표·피해·HP·방어 감소 배열 완전 일치. 6회 접촉 오차 0. 일반 스테이지 전체 클리어 테스트로 세지 않음.|
|보스 1-10: 엘리야·노아·삼손·빈칸·아론, 1280px 1× / 390px 2×|각 W3 28턴 승리. 양쪽의 동일 항목 완전 일치. 엘리야의 세 기술, 6회 접촉 오차 0.|
|닫힌 하늘 권한·수명|방어 5→3인 대상이 기준 피해 12를 맞으면 7→9. 엘리야의 다음 두 행동까지, 갱신하되 중첩 없음; 방어 0·독·보스 보호·다음 웨이브에 잘못 적용되지 않음. AUTO의 실제 방어 확인.|
|승인 모델|GLB 2,138,136B · 20,000 삼각형 · 52관절 · SHA256 `c27f36160c6a70e425b2aa52e2e8f861827ca795df0bc3a1479c8e18e686c543`.|
|스킨·그립·카메라|실제 스킨 정점 287,925개 표본. 검사 포즈에서 손잡이 8mm 안의 실제 손 정점 최소 107개. 평지 지팡이 하단 최소 2.31cm, 발사 소켓 오차 0. 동료 상세 카메라 22,240개 투영에서 프레임 밖 0.|
|기존 노아 궁극기 단일 회귀검사|390px 2×, 실제 동물 여섯 마리. 적 4명에게 각각 1회 판정, 접촉 오차 0. 전체 기존 캐릭터를 대상으로 대량 경기를 되풀이하지 않았다.|
|빌드|Three.js 번들 재생성, npm run build 및 npm run validate 성공. npm 패키지는 추가하지 않았다.|

## 재현

Node 의존성 설치 후 루트에서 실행한다. `TRACE247_OUT`은 저장할 JSON 경로다:

```sh
node pilot/test-elijahRules247.mjs
node pilot/test-elijahPose247.mjs
FORMATION_QA235=fast TRACE247_OUT=/tmp/normal-1.json node pilot/test-elijahBattle247.mjs 390 1 1 solo 18
FORMATION_QA235=fast TRACE247_OUT=/tmp/normal-2.json node pilot/test-elijahBattle247.mjs 1280 2 1 solo 18
WITH_NOAH247=1 LINE235='[18,11,26,null,28]' FORMATION_QA235=fast TRACE247_OUT=/tmp/boss-1.json node pilot/test-elijahBattle247.mjs 1280 1 10
WITH_NOAH247=1 LINE235='[18,11,26,null,28]' FORMATION_QA235=fast TRACE247_OUT=/tmp/boss-2.json node pilot/test-elijahBattle247.mjs 390 2 10
node pilot/test-noahBattlePhase246.mjs 390 2 1 solo 11 3
ESBUILD=./node_modules/.bin/esbuild bash pilot/build.sh
ESBUILD=./node_modules/.bin/esbuild bash pilot/build-companion230.sh
npm run build && npm run validate
```

선택: 호스트에 Python Playwright와 소프트웨어 WebGL 2를 지원하는 Chromium이 있으면 아래 명령으로 본 게임의 390px·1280px 결과 PNG와 JSON을 남길 수 있다. 로컬 호스트와 `?elijahLocal=247`이 모두 맞아야 신규 전투 경로를 연다. 테스트용 연결을 활성화할 목적으로 기존 배포본을 수정하거나 실제 저장을 사용할 필요가 없다.

```sh
ELIJAH_QA_OUT=/tmp/elijah-browser CHROMIUM_EXECUTABLE=/path/to/chromium python scripts/test-elijahBrowser247.py
```
