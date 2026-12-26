# v240 · 예루살렘 로비 / 불꽃의 용사

## 승인된 디자인과 구현 범위
A 시네마틱 파티 레이아웃 + 후속 5번 '불꽃의 용사'의 남색/금색 프레임과 진홍색 모험 버튼을 기존 **정식 메인 홈**에 이식한다. 별도 미리보기로 게임을 갈아 끼우지 않는다. 원본 v239 계정, 학습/타이머, 편성/소환/성장/시장/레벨 보상, 스토리, 전투, 환경설정과 음악의 기존 기능이 계속 동작한다. 작은 화면에서는 시장/다윗 결투/전장 체험/풍경이 실제 전체 메뉴의 가까운 바로가기에서 열리고 모든 재화는 계속 표시한다. 일반 학습 모드와 홈 외 모든 원래 화면의 렌더 함수는 그대로 위임한다. 기존 DB/API/저장 형식, 판정/보상, 스크립트 v239와 원본 미디어 107개를 변경하지 않는다.

- 실제 편성 슬롯의 순서와 구성원 0–5명을 읽는다. 지원 다섯 동료의 원래 GLB 포즈와 텍스처를 사용한 기존 디자인 검토용 오프라인 렌더를 알파 경계만 잘라 무손실 WebP로 이식한다. 로비에서 다섯 개 WebGL 리그를 동시에 실행하지 않는다. 다른 동료/실패한 이미지의 기존 원래 그림과 기존 상호작용·성장 메뉴는 그대로 사용한다. 동료 상세 및 전투의 실제 3D는 유지된다. 로비 이미지는 실시간 3D 애니메이션이나 실기기 GPU 스크린샷이라고 주장하지 않는다.
- 모든 퀘스트, 덱 전투력, 골드/행동력/말씀, 실제 타이머, 레벨, 현재 스토리는 조회한 값이다. 예시 수치를 실제 UI에 넣지 않는다.
- 기존 예루살렘, 아이콘 스프라이트, 펫, 풍경 효과, 보상/성장 알림 사용. 새 캐릭터/유료 생성/음향/음악 없음.
- 문서에서 제시된 외부 링크와 리뷰용 합성 데이터는 테스트에서 실제 계정으로 접근하거나 기록하지 않는다.

## 자산 출처/배포
기존 3D GLB 다섯 모델 (v236 실제 포즈 추출, 동일 자산 v239) 및 기존 예루살렘 원본의 SHA256:
a04818b402e5352e401d80b3abebd9592bb216b51c39a800bb0a80aa37ad95f9  web/mosesCast143.glb
b8b546f9b51a1aa58ae58cd734bb5684293f98fa9cacfb5e2378676345d4adf7  web/samsonRig202.glb
2ee9f859ed7ab1c72efb974def9126d491f954de2e366ab0bd532df62fa13b08  web/davidRig212.glb
66d44158990e704c520090fbcf1f050190fce03daf7f47a93b9e1c3e7a5ac393  web/joshuaRig213.glb
31f8a5866b95651ea639d4e6ddca877a4f70a5bc16ac97977e8722aa4f967f64  web/aaronRig214.glb
38fdeb170758329e9f0d6e72bcaa453f295e058500a76116ff5429c19c453748  web/jerusalem.webp

새 파일의 변환: 원본 디자인 검토용 다섯 투명 RGBA PNG 660×860의 alpha getbbox로 crop한 후 lossless WebP exact. 모든 crop RGBA pixel 배열과 재디코딩 배열 비교 일치. 실제 선택한 폰트는 기존 로컬 설치 Noto Sans CJK KR Bold (TTC index 1), Barlow Condensed Bold 700, Bebas Neue Regular 400. 모두 SIL OFL 1.1. 로비의 문구와 수치 표시를 잘라낸 부분집합 WOFF2이며 수정된 가족 이름은 Calling UI Sans KR / Calling UI Condensed / Calling UI Display. 원본 저작권/라이선스는 [Noto CJK](license-lobby240/Noto-CJK-copyright.txt), [Barlow](license-lobby240/Barlow-OFL.txt), [Bebas Neue](license-lobby240/Bebas-Neue-OFL.txt) 및 실제 게임 메뉴의 `/lobby240-font-license.html`에 제공한다. 이름/동적으로 추가된 글자는 시스템 폰트 대체가 가능하다. 117/117 현재 로비 고정 한글 글자 포함, Noto cmap875; 각 라틴 cmap98. 폰트Tools 4.57.0. 기존 이미지·음향·모델의 원본 파일 교체 없음.

선택 디자인의 원래 투명 렌더 SHA256:
- moses.png: 8e8952c1b6fd307a78fbfb0b1884d775d312924bfcc63d350df23717bb99c60f
- samson.png: b147b4e8c41e56e30ad79adc7d4cf6374f950ab7c6f109e69519b06c1a87f3d0
- david.png: 7ac6742f8783bc0c386ddf6b21d06fd415c97051e068b455da1bfdd7b641671f
- joshua.png: c4407d4e35b7a61032556247f17647ba0b01e23e45831aab9f074291a419552c
- aaron.png: 24656735a9cf9d3b1403339a421617b5e2456c50b5861369dc8451a9ef9ce338

- WebP 5장 합계 1,042,916 bytes; subset WOFF2 3개 합계 142,532 bytes.
- 새 파일 이름 SHA256:
9d09dddae6f95819b3f0c625fcaec7cf2bcb8dccf67793ed2390b5de263e6c70  web/lobby240-aaron.webp
d24984b7755cd4149287ef4a32e64cd630179ef40aaf501dbc6748ea077948de  web/lobby240-david.webp
d65cf4b0582a4201c673534fb377ab7864de7d7eb2ee9216e4dd437973214d96  web/lobby240-joshua.webp
589a4718cdb2695fb642393e84c8d9dc1e9b66db333f1579b4bc48f525fc8f16  web/lobby240-moses.webp
cedff5052bc988080845e686f2ad5cd18d0d53146f49b86f322077d902e29265  web/lobby240-samson.webp
5c87e6c89edd1c08cae5829ac681757f7f63c5d81709b0b8b815cc03b0682454  web/calling240-condensed.woff2
aef7d285f12c45607efe893a9ec7ce2073430b47459810d9bf9fec522026e8ae  web/calling240-display.woff2
f040a59b8d180f76d7aa104e164901db5fd773d1a476102eb69fd77d94f4e5f4  web/calling240-kr-bold.woff2

원본 폰트 파일 SHA256 (로컬 설치 자료; 저장소에는 재배포하지 않는 전체 폰트):
- NotoSansCJK-Bold.ttc: faa5f3656a78b2e2d450d27fe8382c778bc2b6bb5ea29c986664a6a435056ceb
- BarlowCondensed_700Bold.ttf: 53550669f93c07de6221e051905462f862066459eb50148268b5628104a58a30
- BebasNeue_400Regular.ttf: 830ea186acffc2316ed1a4e42319246ba3b46b04e33a211079249bf901193f04

기존 SHA 키 불변 자산 107개 + 새 allowlist 8개의 정확한 bytes만 선택 fallback. DB를 전혀 접근하지 않는 메모리 버킷에서 HEAD가 seed를 쓰지 않고 최초 GET만 immutable seed, 재조회 bytes/MIME 일치, 없거나 실패해도 embedded fallback, POST/unknown reject 검수. 실제 개발자 서버 seed/배포는 검수 후 별도 실행한다.

## 검수 방법
```sh
npm run build
npm run validate
node scripts/test-lobby240.mjs
node scripts/storyGate239.mjs
node pilot/test-entry223.mjs
node pilot/test-entryWorker234.mjs
node scripts/test-edenStoryRoutes231.mjs
node pilot/test-officialSafety234.mjs
node pilot/test-jerichoSourceIdentity234.mjs
node scripts/test-lobbyStage129.cjs
```

1. synthetic roster 314종 (120 기존 5인 전순열, 32 동료×5 solo slots, 32 partial masks, 혼합/정렬 불일치) 정확한 실제 연결 id, 원래 도감 artwork/오류 복귀·그림 경로, 모든 non-home 기존 frame 위임, 문자열 처리 및 read-only 렌더 검사.
2. 구 v239 built Worker와 기존 107개 미디어 메타/bytes, 메인 index.html을 제외한 구 텍스트 제공 bytes 모두 일치(전투 bundle 포함). 새 8개 GET/HEAD/MIME/reject, 실제 /?release=240 신규 script/style 경로 확인.
3. v239 전투 bundle SHA256 `42d71af5f9064c2c1845c61becbae9f3dd228a745ad2516d7e7bcdcc59ebb3e6` 및 kernel `4d908ca15b3ebbf207a18f5a24fbd93e7fd331e9559773f119798abeb8a69b86` 동등. 실제 원본 에덴 진입 36 케이스 + 로컬 Worker route, 연속 1-1~1-10의 30 웨이브 기존 보상 정확히 한 번(25G/50XP/20말씀), 재도전 별, 중복/권위/이탈/2D 대체; 기존 여리고 26 source 검증 및 원래 0~5인 레거시 그림.
4. 독립 브라우저 QA: 동일 원래 메인 HTML/JS/실제 go(9), 계정 대신 합성 local state만 입력한 지원되는 로컬 preview. 이전/이후 PC 및 390px 실제 Chrome UI를 직접 살핀다. 실제 기기 GPU 및 FPS, 실제 스피커와 실제 계정 저장 값은 검수 범위에 없다. 기존 초기 스크립트 로딩 중 timer 참조 오류는 v239에도 있지만 부팅 후 없음.

## 독립 브라우저 최종 합격
합성 계정의 이전(v239) 실제 메인과 수정 실제 메인, 기존 코드 자체로 1280×894·390×844 시각 비교. 초기 데스크톱 제목에 상속된 불투명 카드, 세로 이름표와 퀘스트 카드 겹침, 옆 메뉴와 동료 터치 박스 겹침, 작은 화면에서 빈 덱 버튼이 CTA에 가려짐을 발견해 정정했다. 원본 이미지를 사용한 PC/모바일 테스트 브라우저의 사용자 확인 화면은 별도 합성 fixture이며 별도 신규 게임이나 실제 계정으로 배포하지 않는다.
- 실제 Chrome 8 viewport(320×568, 360×800, 390×844, 667×375, 768×1024, 1024×768, 1280×894, 1291×894) 1,746 실제 브라우저 hit samples: 잘못된 클릭 0; 모든 실제 조작 44×44 이상; 버튼간 교차, 화면 밖/전체 스크롤, 이름표-미션 겹침, 재화 잘림 0. 320 빈 덱 avatar/소환·편성 CTA 별도 회귀, 좌표 y253..368에 모두 실제 접근 가능.
- 실제 화면 9개 roster/currency canary: 0~5, 미지원 혼합, 320 빈 덱, 극대 G123,456,789/말씀9,876,543/행동력999/Lv88 긴 사용자 제목. 원본 ID/편성 순서, 수치 모두 맞고, 기존 솔로몬 그림 복귀. 합성 계정의 게임 값 및 원격 API POST0. 실제 세 신규 font check 모두 true. 부팅 후 JS 오류0.
- 실제 버튼 경로: 퀘스트·묵상·보상·기록·노트·지도·내 캐릭터·동료·소환(실제 뽑기 없음)·덱·시장·전체 메뉴·날씨·타이머 시작/정지·설정/음악 토글/선곡(오디오 mock, 재생 없음)·원래 다윗 결투 및 전장 체험. 실제 삼손 이미지→원래 대화→동료 성장 UI Lv12, 기존 WebGL 불가시 그림 fallback, 유료·성장 입력 없음.
- 실제 메인 Story→gate21→에덴 스테이지 1-1→정식 3D 전투 시작은 v239 원본 `/eden184.html?stage=1-1&release=239` 권위 iframe을 실행. 관리 브라우저 WebGL2 사용 불가에 따른 실제 native 안내→검수에서 실제 2D 전환 버튼을 눌러 원래 TURN 01/W1/6적/5인으로 돌아오는 경로 확인. 판정/게임 값 불변, API POST0. 실시간 전투의 물리 GPU 출력/FPS/실제 아이폰 및 실제 스피커는 측정하지 않음. 로비 이미지 자체는 기존 모델의 정지 렌더.
- 독립 최종 시각 확인에서 태블릿 세로 화면의 전화기용 82px 슬롯 폭 때문에 모델이 밀집한 것을 발견했다. 600–900px 세로 전용 슬롯 상한 146px, 이름표 가독성만 정돈했다. 실제 768×1024와 추가 600×900 장면에서 다섯 원본 모델이 뚜렷이 분리되고 이름표가 보인다(일부 자연스러운 소품/옷자락 가장자리 겹침만). 두 화면 별도 414/414 실제 hit samples 정확, 모든 조작 44px 이상, 추가 겹침/잘림·스크롤·상태 변화·POST·부팅 후 오류 0. 다른 기존 7개 화면에서는 해당 media query가 작동하지 않는다. 최종 lobby JS SHA256 c50d8528bc3eb9f7ec54e3700df0aa1971015b594c3a6a1d985c7917379626db, CSS 3853fecc657dcf04b8c19cfa58fa75f2c202da5cdaae9cd94e972855364c126a. 로컬 Worker SHA256 fcb82d895416c44b55164b0e71c0a6254cfab96f1e4a28a114434c46625ad8d9 (9,098,275 bytes). 독립 QA 최종 release gate PASS.
