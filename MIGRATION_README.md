# v230 빠른 시작 (다른 AI · 개발자)
이 저장소의 기존 main이 작업 기준이다. 새 저장소를 만들거나 푸시하고 시작할 필요가 없다. 사용하는 AI에는 이 GitHub 저장소의 접근 권한이 별도로 필요하다.

1. `git switch -c work/feature`로 자기 브랜치를 만든다. 아래 옛 v192 가이드의 새 저장소 생성·푸시 단계는 건너뛴다.
2. Node.js 20 이상과 Bash에서 `npm run build && npm run validate` 후 `node pilot/test-entryWorker230.mjs`, `node scripts/test-companion230.cjs`, `node scripts/test-edenStoryKernel229.mjs`를 실행한다. 빌드와 위 검증은 별도 패키지 설치 없이 동작한다.
3. `python -m http.server 8080 --bind 127.0.0.1 --directory web` → http://127.0.0.1:8080/eden184.html?release=230 로 기존 3D 전장을 볼 수 있다. 로컬 정적 프리뷰는 계정·저장 API가 없는 별도 환경이다.
4. 소스 JS를 편집해 3D 번들을 다시 만들 때만 `npm install --no-save --package-lock=false three@0.170.0 esbuild@0.25.12` 후 `export ESBUILD="$PWD/node_modules/.bin/esbuild"`; `bash pilot/build.sh` (전장), `bash pilot/build-story229.sh` (스토리), `bash pilot/build-companion230.sh` (동료) 중 변경 대상만 실행한다. 이후 Worker 빌드와 관련 테스트를 재실행한다.
5. web/은 브라우저 번들과 아트, pilot/은 Three.js 원본, scripts/는 스토리 커널 빌드·테스트, worker/는 서버 원본이다. 실제 DB·저장·호스팅 식별자 및 인증 정보는 개발에 필요하지 않다. 이 복제본을 자동 배포하지 않는다.
6. 자산의 권리는 기존 소유자에게 있다. 다른 프로젝트로 음악·모델을 재배포할 권한을 부여하지 않는다.

---

# THE CALLING · 부르심 — Windows 개발 시작
1. Git, Node.js, VS Code, GitHub CLI 설치. Cline 확장 설치 (VS Code 확장 메뉴에서 Cline 검색).
2. GitHub CLI에서 `gh auth login`, GitHub.com → HTTPS → 브라우저 로그인. 기존 계정 사용.
3. 새 비공개 GitHub 저장소 만들기 (이 프로젝트 폴더에서 실행): `gh repo create the-calling --private --source=. --remote=origin --push`. 저장소 이름 중복 시 원하는 다른 이름 사용. 저장소가 정말 private인지 확인하고 `git push origin --tags` 실행.
4. VS Code에서 프로젝트 폴더 열기. Cline 설정: API Provider OpenRouter, 본인 API Key, Model `openrouter/free` 또는 선택 가능한 `:free` 모델. 유료 크레딧 충전 및 유료 모델 사용 금지. 무료 쿼터는 제한적이며 모델 가용성은 변경될 수 있다. 소스가 외부 AI 제공자에 전송될 수 있으므로 민감한 데이터는 포함하지 말 것.
5. 체험 로컬 실행: 터미널에서 `npx http-server web -p 8080 -c-1` (최초 npm 설치 질문에 확인) 또는 Python 사용 시 `python -m http.server 8080 --directory web`. http://localhost:8080/eden184.html 열기. 원본 D1/로그인과 연결되지 않음. 메인 웹 화면은 정적 미리보기이며 저장 API는 이 서버에서 작동하지 않음.
6. 전체 서버 빌드/검증(Windows는 Git Bash): `npm run build`, `npm run validate`. 3D 변경 후 재번들 방법은 pilot/README.md 참고.
7. AI에게 첫 지시: "AGENTS.md, PROJECT_STATUS.md, CHANGELOG.md와 최근 Git 기록을 읽고 현재 상태를 설명해. 아직 파일 수정이나 배포는 하지 마."
8. 다음 작업부터 브랜치에서 개발하고 완료 후 테스트+기록+커밋. AI 교체 전 변경사항 커밋하고 새 AI에 상태 파일을 읽히기.
9. 원본 v191은 `git show site-v191`, v192는 `git show site-v192`로 확인한다. 과거 버전 실험은 `git switch -c test-v191 site-v191`처럼 별도 브랜치 사용.
10. 라이브 배포는 별도 승인 후 별도 호스팅/인증/DB 이전 설계 필요. 원래 사이트 링크는 계속 사용 가능하며 이 복제본의 변경은 원본에 자동 반영되지 않는다.

공식 안내: https://docs.cline.bot/joining-replit ; https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github
