# community PRD 문서 묶음

<!-- release-document: reference -->
> **문서 구분: 제품 명세 진입점.** 현재 작업 순서는 [앞으로 할 일](../../docs/plan/NEXT_WORK.md), 구현·검증 상태는 [구현 현황판](../../docs/development/IMPLEMENTATION_WORKBOARD.md)을 따른다.

사이숲은 관심사에 맞는 오프라인 활동을 찾고 참여하며, 관계 유지와 후속 운영·정산·안전 절차를 이어 가는 서비스다.

## 처음 읽는 순서

1. [서비스 정의](../docs/overview/service.html)와 [업무 영역 21개](../docs/overview/architecture.html)로 제품 범위를 확인한다.
2. [기능별 PRD](02_feature_prds/)에서 실제 입구·행동·결과·상태·권한·실패 복구를 읽는다.
3. [공통 정책](03_policy_prds/)과 [기능 수용 기준](../docs/qa/acceptance.html)에서 횡단 규칙과 확인 조건을 확인한다.
4. 문서를 고칠 때는 [작성·검수 기준](FEATURE_PRD_STANDARD.md)을 따른다.

## 정본과 갱신 방식

제품 정책은 승인된 결정과 명세가, 실제 계약과 구현은 해당 버전의 코드가 정본이다. 둘이 다르면 차이를 기록한다. 코드가 있다는 이유로 정책을 바꾸거나 실기기·외부 연동·공개를 완료 처리하지 않는다.

서버는 `community_api/modules.txt`에 적힌 모듈에서 실제 Controller·Service·DTO/VO·enum을 읽는다. 관리자 서버도 `community_api/admin-app`에 있다. 앱은 실제 입구부터 API·Repository·Provider·Screen/Widget까지 대조한다. 여러 저장소가 걸친 기능은 [구현 교차표](../../docs/development/IMPLEMENTATION_CROSSWALK.md)를 출발점으로 삼는다.

기능 본문은 제품 동작을 설명한다. 기술 계약을 복사해 또 하나의 정본으로 만들지 않는다. 코드 위치 블록은 `node verification/sync_source_reference_docs.mjs`로 검사하고, 소스를 확인한 뒤에만 `--write`로 갱신한다. 이 명령의 통과는 제품 설명 전체나 실행 시험의 통과를 뜻하지 않는다.

기능 Markdown을 고치면 관련 HTML, 영역 페이지, 정책과 QA의 같은 설명도 대조한다. 현재 현황 사이트는 검토한 정본 스냅샷을 따르며, 구현 버전과 실제 배포 버전을 구분한다.

## 구성

| 위치 | 역할 |
|---|---|
| [175개 기능 PRD](02_feature_prds/) | 기능별 사용자 흐름·규칙·수용 기준 |
| [공통 정책 6개](03_policy_prds/) | 상태·권한·알림·결제·개인정보·기획 QA |
| [작성·검수 기준](FEATURE_PRD_STANDARD.md) | 기능 PRD를 쓰고 확인하는 법 |

서비스 개요, 업무 영역, 상태와 권한 표, 수용 기준의 요약은 [문서 사이트](../docs/index.html)에만 둔다. 같은 내용을 Markdown 으로 한 벌 더 만들지 않는다.

## 로컬 원천 자료

기능 175개 중 117개는 `units/` 원천 메모가 있고, 나머지 58개는 코드·제품 결정·구현 기록에서 출발했다. `units/`와 `prd_tools/`는 로컬에 있지만 Git에서는 제외한다. 옛 생성 도구를 교정한 현재 PRD에 다시 실행하지 않는다.
