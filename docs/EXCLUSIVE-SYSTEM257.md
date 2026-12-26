# THE CALLING 전용 무기 시스템 v257 – 격리 검수본
기준: 독립 `gear-system-v256` 소스. 실계정 접근/데이터 이관/공개 배포 없음. 일반 장비 v256의 소환·확률·장착 데이터와 별개. v256 실제 root의 옵트인 UI 변경분(gearUI256.js/css, GEAR-SYSTEM256.md, test-gearBrowser256.py)은 수정하지 않았다.

## 사용자가 승인한 룰
- 전용 무기 소환은 별도 탭, **150 G / 1회, 1500 G / 10회**. 공용 장비/동료/SR+ 티켓 및 일반 장비/동료 천장에 영향을 주지 않는다.
- 선택한 무기 10%, 전용 강화 재료 90%. 선택한 무기를 지정해서 해당 무기만 무기 결과로 나오며, 선택 동료별 독립 천장 30회(29회 연속 미획득 다음 보장). 전환해도 대상별 횟수 보존. 소환에서 나온 무기 결과(중복 포함)는 그 대상 천장 초기화.
- 첫 획득 시 무기고에 보유되며 자동 장착되지 않는다. 장착하려면 해당 동료를 영입한 상태에서 본인이 장착 버튼을 직접 누른다. 동료 미영입 상태라도 무기 소환/보유 가능, 장착은 제한.
- 중복 무기는 동일 동료 전용 각성 재료 +1로 변환. 90% 비무기 결과는 범용 **전용 강화 재료 +1**. 일반 강화석/친밀도 각성석과 구분한다.
- 전용 강화 재료 2개로 +1, 최대 +5; +5에서 해당 동료 전용 각성 재료 1개로 초월 +1, 최대 3. 사용자 추가 승인 필요 시 config만 변경 가능. 
- 직접 소환 1×/10× 모두 settle 후 소환 연출 공유. 미리보기/결과 다시 보기에서 재화 소모·보상 지급 없음. 재화가 모자라거나 전투 중·모달 충돌·잘못된 stale 대상/비용이면 거래 거부.
- 신규 10종만 실제 시스템에 들어가며 나머지 22명은 기존 자동 전용 무기·기존 강화/각성석과 효과를 그대로 사용.

## 첫 10종
|동료|장비|근거·구분|
|---|---|---|
|모세|모세의 지팡이|출4:2–5,14:16 · 본문 물건|
|삼손|삼손의 턱뼈|삿15:15 · 본문 물건|
|다윗|다윗의 물매|삼상17:40 · 본문 물건|
|여호수아|여리고의 나팔|수6:4–20 · 제사장들이 부른 나팔 사건 모티프, 여호수아 개인 소유라는 주장 없음|
|아론|싹 난 지팡이|민17:8 · 실제 본문 물건|
|노아|방주의 나무|창6:14 · 방주 재료에 영감 받은 창작 유물, 노아의 개인 무기 아님|
|엘리야|엘리야의 겉옷|왕하2:8,13 · 실제 본문 물건|
|다니엘|다니엘의 자주색 겉옷|단5:29 · 본문 의복|
|솔로몬|지혜의 판결검|왕상3:24–28 · 검을 가져오게 한 사건을 상징한 창작 유물, 개인 소유 아님|
|요나|깊은 물의 표징|욘1:17,2:10 · 큰 물고기 사건의 창작 유물|

실제 10개 WebP 아트 SHA/크기 일치, 개별 자산 135428 bytes, 신규 소환/전용 무기고/동료 전용 슬롯/상세/실제 결과에 적용. 기존 3D 전투의 모델, 지팡이, 턱뼈, 물매, 방주, 불수레, 법정, 큰 물고기 등 기술 소품과 모든 스킬 사용 조건 자체는 건드리지 않았다. 장비가 없어도 기존 평타/스킬/궁극기 사용 가능.

## 사용자 수동 옵트인 및 데이터
`EXCLUSIVE_RULES_APPROVED257=true`는 승인된 규칙의 UI 노출만 의미하고 자동 이관을 하지 않는다. 기존 사용자는 처음 전용 소환 탭에 들어가도 소환 버튼 disabled; 새 규칙 적용 버튼 → 실제 설명 모달 → 체크박스 → 적용. 취소/ESC/닫기는 저장 변경 없음. 설명에는 10명 자동 무기 효과 중단, 강화/초월 수치 보존 및 최초 획득 복원, 스킬 무관, 나머지 22 유지가 담긴다.
`exclusive257={version:1,owned:{hero:{rank,exalt}},equipped:{hero:true},pity:{hero:n},forge:n,awaken:{hero:n},legacy:{hero:{rank,exalt}}}`. 키가 유효한 열 명만 허용. 새 기록은 보유, 장착, 재료, 천장 0으로 시작. 기존 `progress.relicRanks`와 `fellow25.ascent.exalt` 값은 지우지 않고 열 명만 정확히 복사 보존한다. 새 모드에서 이 열 명은 구 자동 무기 효과 적용을 중단; 최초 직접 소환으로 획득 시 해당 기존 rank/exalt 수치를 복원하고, 아직 직접 장착 전이라 효과 미적용. 기존 강화석/각성석, 일반 장비, 공부·노트·스토리·동료·XP·골드·티켓·다른 진행 필드는 변경하지 않는다. 진행 중 전투/잘못된 기존 스키마/저장 크기 1,450,000 bytes 초과 시 opt-in 거부 및 기존 상태 보존. `exclusiveRollbackPreview257(g)`는 복구용 기존 게임 복제본과 신규 전용 데이터 복제본만 반환, 실제 롤백 쓰기 없음. 실제 backup validatePack에서 무결성 검사.

## 정확한 전투 효과
기존 강화/초월 크기 보존: 직접 장착한 전용 무기 **스킬 주 효과 +[1 + 강화 rank + 2×초월]**, 최대 +12. 직접 획득 전 및 미장착은 +0. 평타 보너스 없음. 이 열 명의 옛 자동 `signatureBuff`는 새 모드에서 제외하고, 실제 native canonical act()에서 스킬 주 효과에 한 번만 추가. 피해가 있으면 피해, 아니면 회복, 아니면 해당 반격 방어. 두 명 합격기는 해당 장착자 별로 한 번만 적용. 
공식 3D 역시 native canonical act() 이용: 기존 3D는 옛 signatureBuff가 반영되지 않았으나 새 전용 효과는 실제 스킬에 적용. 아론의 개인 보호막은 보호막 수치에 +X, 노아의 홍수/방주 보호막은 살아 있는 아군 사이에 정수 분할하여 총합 +X를 한 번만 적용(전체 팀에 각각 X씩 중복 증폭하지 않음). 나머지 피해/회복 없는 지원 기술은 실제 현재 반격 방어에 합산. 기존 기술의 범위/연출/행동권/보호막 기본 값/스킬 사용 가능 조건 자체는 보존. 효과 표기는 전용 상세와 스킬 탭에서 별도 표시. 레거시 3D preview DTO에는 실제 숫자 보너스만, 개인 기록/보유 상태/재료/골드/legacy archive 전달 없음.

## 빌드 및 전달
`web/exclusiveCore257.js`와 `web/exclusiveUI257.js/css`를 index에 app.js 바로 앞 로드. 코어는 generated story kernel에 포함, UI는 omit. 생성본 `web/edenStoryKernel229.js` 소스 직접 편집 금지.
```
CALLING_JONAH254_R2_VERIFIED=1 CALLING_SOLOMON249_R2_VERIFIED=1 CALLING_DANIEL248_R2_VERIFIED=1 CALLING_ELIJAH247_R2_VERIFIED=1 CALLING_LOBBY240_R2_VERIFIED=1 CALLING_NOAH246_R2_VERIFIED=1 CALLING_STORY245_R2_VERIFIED=1 CALLING_ELEMENT253_R2_VERIFIED=1 CALLING_GEAR256_R2_VERIFIED=1 npm run build
npm run validate
```
일반 장비 R2 플래그는 root v256 실제 24개 SHA/byte 검증 이후에만 1, 아니면 unset. 신규 `CALLING_EXCLUSIVE257_R2_VERIFIED`는 10개 실제 배포 seed 및 SHA/byte 검증 이후에만 1. 최초 seed는 10개만 embed(일반 seed 미검증이면 24 추가); manifest `docs/exclusive-art257.json`. v256 source 그대로 유지하고 이 패치만 적용. 실제 기기 FPS/발열은 미측정.

## 검수
`node scripts/test-exclusiveCore257.mjs`: opt-in 미승인 시 무변경, 이전 rank/exalt 복원, 직접 장착, 22명 legacy, 10% 경계, 30회 타깃 천장, 1/10회 정산, 중복 변환, 강화/초월, 미영입 제한, invalid RNG/재화부족 원자성, private DTO, rollback preview.
`EXCLUSIVE_SKIP_BATTLE=1 python scripts/test-exclusiveBrowser257.py /tmp/chromium /tmp/exclusive-ui257`: actual game UI 390/1280, 10 art 로드, target hitbox >=44px, 체크·취소·확인, 1/10회 실제 result/cost, 재감상 무변경, 수동 장착·해제, 강화/초월, 동료 전용 상세, 실제 backup validator. 
`EXCLUSIVE_QA_WIDTH=390 python scripts/test-exclusiveBrowser257.py /tmp/chromium /tmp/exclusive-battle257`: actual official 3D WebGL2 skill dispatch after two basic actions, no actual data mutation or HP/gauge cheat. One targeted skill only, not repetitive battles.
