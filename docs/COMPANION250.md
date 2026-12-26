# v250 동료의 전당: 실제 3D 스킬 미리보기 연결
- v249 동료 상세 화면은 하나의 pose-only 시연과 구형 2D watchRoster51/watchTrio47 버튼 중심. 모바일 CSS에서 빠른 기술 목록 숨김. 새 SSR/UR 전투 기술 누락.
- 현재 canonical `kit231`의 9명/33개 실제 3D 기술 이름과 슬롯을 동료 상세 및 스킬 탭에 표시. 미리보기는 실제 에덴 renderer의 GLB, 기술 효과, 카메라, 실제 접촉 연출 그대로 사용한다. 과거 전용 스킬/각성/성장 정보는 별도 접기 메뉴로 유지.
- 독립 synthetic fixture authority는 실제 계정 진행·mission/act·저장/보상/API에 접근하지 않는다. 부모 frame + nonce + 동일 출처 + 순번·기술·대상 검증. 재생 전 기존 동료 전시 GPU 종료, 닫기 즉시 해당 frame/GPU 해제 및 전시대 복구. 실제 피해 및 회복과 다르게 미리보기는 시연용 수치로 표기. 3D 미지원 시 명시적인 닫기/재시도; 실제 스토리 fallback은 유지.
- `node pilot/test-companionPreview250.mjs`: 9명33기술 이름·사건·재생·잘못된 명령 거부 전수 검사. 390px 엘리야 불수레, 1280px 솔로몬 성전, 390px 아론 회복 대표 actual WebGL2 SwiftShader 각각 2회 재생, 닫기, 동료 복귀. 합성 기록 추가 쓰기0, API0, 오류0, 누락0. 전체 33개의 개별 GPU 화면을 전수 확인한 것은 아님. 실제 물리 휴대폰 FPS 미확인.
