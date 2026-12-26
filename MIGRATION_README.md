# v261 — Codex 빠른 시작
1. 기존 저장소 main의 최신 커밋을 받아 별도 작업 브랜치에서 시작한다. 새로운 저장소를 만들 필요 없음.
2. [v192~v261 인수인계](THE-CALLING-HANDOFF-v192-v261.md), AGENTS.md, PROJECT_STATUS.md, 최신 docs/를 먼저 읽는다.
3. Node.js 20+ 및 Git Bash. `npm install --no-save --package-lock=false three@0.170.0 esbuild@0.25.12` (3D 재빌드 필요할 때). `ESBUILD=$PWD/node_modules/.bin/esbuild bash pilot/build.sh`, `bash pilot/build-companion230.sh`; 커널은 `node scripts/build-edenStoryKernel229.mjs`.
4. 로컬 정적 테스트: `python -m http.server 8080 --bind 127.0.0.1 --directory web`. 본 계정 API나 DB를 사용하지 않는 로컬 테스트다. 정식 Story 합성 계정은 scripts/make-official-browser234.py 및 실제 브라우저 검수 스크립트를 사용.
5. 실제 룰 코어 우선 확인: `node scripts/test-gearCore256.mjs`, `node scripts/test-exclusiveCore257.mjs`. v261 실제 소환 UI 테스트는 scripts/test-summonStage261.py. Python Playwright와 Chromium 설치/환경 설정 필요.
6. 이 저장소는 실제 Site와 별개다. 호스팅 ID 없는 로컬 빌드는 scripts/build.sh의 빈 manifest fallback으로 검증 가능하나, 실제 기존 Site의 R2 검증 플래그는 해당 기존 Site에서만 사용. 새 호스팅에 그대로 배포하지 않는다.
7. 소스/기능 만들고 난 뒤 실제 화면, 적절한 판정 회귀, 저장 무변경/보상 중복 방지 검수. 이후 기록과 커밋.
8. 개발자 사이트: https://calling-lab-559.jubilantdepot512.chatgpt.site/?release=261&fresh=1 (기존 공개 테스트 서버).
