# v247 · SSR 엘리야 네 번째 실제 기술 / 로컬 최종 후보

이번 후보는 `3e41af1ada22a77186d547ee1e46a0797c9d9ef0`의 세 기술을 이어 실제 불수레 궁극기를 완성하는 작업이다. 원래 v246의 보상·편성·기존 동료와 저장 형식은 그대로다. 네 기술의 실제 일반 3D 전투·보스·복귀·보상·PC/모바일 검수 이후 별도 로컬 커밋에서 기존 정식 스토리 진입 게이트에 ID18을 추가했다. 일반 스토리 주소로 사용하며 별도의 로컬 플래그가 필요 없다. 같은 개발 서버에 최종 업로드하고 확인하는 것은 배포 담당자가 수행한다. 이 변경 자체는 개발 서버나 GitHub에 올리지 않는다.

## Scripture & combat design

- 불수레의 승천(열왕기하 2:11): 불수레와 불말이 두 사람을 갈랐으며 엘리야는 회오리바람을 타고 올라갔다. 두 불말과 불수레의 적 돌진 및 불길 공격은 게임 각색이다. 엘리야가 성경에서 전차를 타고 적과 싸웠다는 표현이나 연출은 넣지 않았다.
- SSR 구성: 기본기+2기술+1궁극기. 원래 기본기(기준14), 갈멜산 낙화(20), 닫힌 하늘(광역 방어40% 감소, 엘리야의 다음 두 행동)을 유지했다.
- 궁극기는 상대마다 기준27의 직접 공격, 원래 성장·보호막·보스 체력 단계·독·유혹·전열 규칙이 적용된다. 일반 게이지 2/2와 엘리야의 선행 3행동이 필요하고 궁극기 발동 후 재충전한다. 이유: 더 강한 광역기만 반복하면 같은 범위의 갈멜산 기술이 없어도 되는 문제가 생기기 때문이다. 재충전은 개별 전투의 상태일 뿐 영구 자원·세이브에 들어가지 않는다. 기존 AUTO도 재충전과 방깎을 확인한다.
- 시간표(전투 논리초): 회오리와 하강 0–1.62, 지면 착지 및 실제 4.60m 질주 1.62–3.62, 선두 말의 실제 스킨 접촉점에서 불길이 대상의 실제 소켓에 도착하는 3.62에 1회 canonical cast, 4.03 이후 불꽃과 모델 상승·퇴장, 5.10에 모든 연출 종료. 두 말이 동시에 피해를 두 배로 처리하지 않으며 보스의 보호가 유지되는 동안에는 대상에 포함하지 않는다.
- 실제 불수레 메시의 차축 두 바퀴는 이동거리/반경에 맞추어 X축 회전한다. 양쪽 말은 동일한 GLB이나 서로 독립적인 골격을 사용한다. 견인끈은 원본의 실제 멍에 링과 말의 움직이는 가슴·머리/옆구리 좌표를 이어 준다. 말의 3.62초 최종 지점은 실제 가중 스킨 정점과 적의 실제 몸체 소켓으로 사전 보정한다. 실제 원본 바위 인스턴스 경계를 읽어 질주 경로를 피하도록 했다. 위치는 플레이백 속도에 관계없이 같은 논리초의 계산값이다.
- 새 SFX는 해당 궁극기의 시작·접촉 프레임에 기존 SFX 믹서를 통해 발생시키는 짧은 화염/저음 충격 효과음(0.30초·0.48초)이다. 음악, 사용자가 만든 기존 WAV, 음량 설정 및 음소거를 건드리지 않았다. 끝 샘플은 0에 수렴한다.

## Approved source models

|asset|exact bytes|triangles / rig|SHA-256|
|---|---:|---|---|
|`web/fireChariot247.glb`|3,713,764|18,154 / native body + actual left/right wheels|5919f5b0380607711c0b5ebee98d231206d9649ed5a09d2fe75c6e85aa43bfc4|
|`web/fireHorseRig247.glb`|2,539,628|15,000 / 45 joints (44 weighted)|f3e551a80d6f56f3e80fa10efe064d2f2d325bd7bf2fdcee1dc408df34dbcac1|

원본 2K 텍스처는 별도 보존하고 1024 모바일 텍스처를 사용한다. 수레는 원본에서 실제 차축 면만 분리한 파생 3D 메시이며, 수레/바퀴 대용 도형은 생성하지 않았다. 실모델 2종은 반드시 모두 로드되어야 팀 전투를 시작한다. 두 자산이 하나라도 빠지면 기존 2D 전투로 언제든 복귀한다. 다른 동료 편성에는 엘리야/불말/불수레 파일을 요청하지 않는다.

## Focused numerical verification

- 1-10 기존 타이틀→에덴의 4인 편성(엘리야·노아·삼손·빈 자리·아론): 1280 1× / 390 2× 각 28턴, 실제 W3 승리. 순서·판정·체력 동일. 궁극기는 W3 21턴에 보호된 뱀을 제외한 남은 세 적 각각 1회 직접 피해. 일반과 보스의 기본 세 기술은 1단계에서 따로 검수했고 변경하지 않았다.
- 실제 가중 발 128개 검수: 최소 여유 약 +4.26mm, 착지 발 여유 최대 +5.12mm; 실제 회전 바퀴 지면편차 약 0~+14.27mm, 회전 거리/반경 오차 0. 대표 경로 두 말 횡간격 일정. 대표 상대의 실제 말 스킨-몸체 소켓 편차 1.42mm. 390/1280 대표 상승·질주·충격 카메라에서 7,296 실제 모델 정점 검사, 프레임 밖 0(최대 |NDC| .719).
- Canonical 첫 클리어 보상: 합성 계정 1-10 최초 보상 골드25·XP50·말씀20, 같은 저장으로 재도전 후 신규 보상0. 각각 실제 엔진 완료 저장 콜 1회, 보상 이후 불법 재시전 거절. 실제 사용자 계정·DB·API 쓰기 없음.
- 실제 브라우저에서 불말 파일 의도적 404: 3D 부팅 실패가 명확히 표시되고 기존 2D 복귀 이후 원래 스테이지/0턴/합성 지갑 일치. 외부 요청 및 계정·API 쓰기 0.
- 실제 390×844 및 1280×850 Chromium WebGL2에서 기존 스토리 입장→기본기 3회→궁극기 1회. 카메라에서 실제 두 불말·수레가 모두 보이고 네 번째 기술 피해가 표시됐다. 실제 53개 바위 경계와의 대표 이동선 여유 390px=1.564m, 1280px=1.486m; 아군 여유 각각 .410m/.488m. 두 환경 모두 API·페이지 오류·누락 파일 0.
- 게이트 승격 후 390px에서 쿼리 플래그 없이 기존 스토리를 다시 열어 노아 포함 5인 [18,11,26,5,28] 전부 준비(0턴). 네 버튼 모두 실제 90×76.56px, 20종 GLB 요청 정상 완료, API/페이지 오류/누락0.
- 승인된 리그/전체 네 기술의 browser/CPU 검수는 로컬 환경과 합성 계정이었다. 물리 iOS Safari·실제 모바일 GPU/FPS/발열·스피커 재생은 아직 측정하지 않았다.

재현:
```sh
node pilot/test-elijahRules247.mjs
node pilot/test-elijahPose247.mjs
node pilot/test-elijahChariot247.mjs
node pilot/test-elijahSettlement247.mjs
WITH_NOAH247=1 LINE235='[18,11,26,null,28]' FORMATION_QA235=fast TRACE247_OUT=/tmp/boss1.json node pilot/test-elijahBattle247.mjs 1280 1 10
WITH_NOAH247=1 LINE235='[18,11,26,null,28]' FORMATION_QA235=fast TRACE247_OUT=/tmp/boss2.json node pilot/test-elijahBattle247.mjs 390 2 10
ELIJAH_QA_OUT=/tmp/ultimate CHROMIUM_EXECUTABLE=/path/to/chromium python scripts/test-elijahBrowser247.py
ELIJAH_QA_OUT=/tmp/ultimate CHROMIUM_EXECUTABLE=/path/to/chromium python scripts/test-elijahMissing247.py
ELIJAH_QA_OUT=/tmp/ultimate CHROMIUM_EXECUTABLE=/path/to/chromium python scripts/test-elijahPublicGate247.py
ESBUILD=./node_modules/.bin/esbuild bash pilot/build.sh
ESBUILD=./node_modules/.bin/esbuild bash pilot/build-companion230.sh
CALLING_STORY245_R2_VERIFIED=1 CALLING_NOAH246_R2_VERIFIED=1 npm run build
npm run validate
```

R2 flags are valid only when all prior index bytes and SHA are verified on the same site by the deployment owner. Seed the new 4 Elijah assets until each exact R2 read is fully verified. Do not introduce a new publicly accessible URL or mutate old progress data.
