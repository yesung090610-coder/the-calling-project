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
