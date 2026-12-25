# F21-01. 제공자 배정·프로필·상품·계약조건 PRD

<!-- release-document: reference -->
2026-11-22 현재 서버·회원 앱·관리자 웹 소스 대조다. 새 제품 시험·브라우저·실기기 통과 기록이 아니다. 실행 순서는 [앞으로 할 일](../../../../docs/plan/NEXT_WORK.md)을 따른다.

## 현재 범위와 실제 입구

호스트/공동 주최자는 이벤트의 서비스 제공자 배정 목록에서 회원을 직접 지정하거나 서비스 카탈로그 상품으로 배정을 요청한다. 제공자는 받은 배정에서 수락·거절·견적·조건 수락을 처리하고, 호스트는 확정과 종료 후 이행 결과를 기록한다. 배정 상태, 실제 이행, 금전 수익은 별도 축이다.

앱 호스트 목록의 추가 버튼은 직접 배정, 서비스 목록 버튼은 eventId를 넘기는 카탈로그 진입이다. 목록과 직접 생성 경로는 eventManage 접근 guard를 사용한다. 직접 생성은 userId를 타이핑하는 화면이 아니라 닉네임 검색에서 사람을 고르고 역할을 입력한다. 요청에는 providerUserId·providerRole만 보내며 assignmentSource를 사용자가 선택하지 않는다.

제공자 센터는 등록/미등록, 프로필, 검증 서류·이력, 내 서비스, 받은 배정을 연결한다. PROVIDER 봉인 설정이면 미등록 등록 버튼과 기존 제공자의 프로필 수정·공개 토글·서비스 관리·카탈로그 입구를 숨기고 기존 서류/배정 정리 입구는 남긴다. 코드에 화면이 있다는 사실을 현재 신규 거래 공개로 해석하지 않는다.

## 배정과 계약 API

| 요청 | 입력·권한 | 반환 |
|---|---|---|
| POST /api/v1/events/{eventId}/assignments | 호스트/공동 주최자, long providerUserId·String providerRole | 201 ServiceAssignmentVo |
| GET /api/v1/events/{eventId}/assignments | 호스트/공동 주최자 | List<ServiceAssignmentVo> |
| GET /api/v1/me/assignments | 인증된 제공자 자신의 배정 | 같은 List, 페이지 응답 아님 |
| POST /api/v1/me/assignments/{assignmentId}/accept 또는 /reject | 배정의 제공자 본인, 본문 없음 | 200 ServiceAssignmentVo |
| POST /api/v1/events/{eventId}/assignments/{assignmentId}/confirm | 실제 eventId 일치·호스트/공동 주최자, 본문 없음 | 200 ServiceAssignmentVo |
| POST /api/v1/events/{eventId}/assignments/from-catalog | 호스트/공동 주최자, Long offeringId·선택 providerRole | 201 ServiceAssignmentVo |
| POST /api/v1/events/{eventId}/assignments/{assignmentId}/terms | 호스트/공동 주최자, long agreedGross·long depositAmount·String payload | 200 ServiceAssignmentVo |
| POST /api/v1/events/{eventId}/assignments/{assignmentId}/terms/quote | 제공자 본인, 위 금액/본문과 LocalDateTime expiresAt | 200 ServiceAssignmentVo |
| POST /api/v1/events/{eventId}/assignments/{assignmentId}/terms/accept | 상대방, Integer expectedTermsVersion·String expectedFeePolicyVersion | 200 ServiceAssignmentVo |
| GET /api/v1/events/{eventId}/assignments/{assignmentId}/terms/current | 제공자 본인 또는 호스트/공동 주최자 | ServiceAssignmentTermsVo |
| POST /api/v1/events/{eventId}/assignments/{assignmentId}/fulfillment | 호스트/공동 주최자, fulfillmentStatus·reason | 200 ServiceAssignmentVo |

생성·카탈로그·terms 쓰기는 신규 PROVIDER 범위다. 기존 배정 조회·직접 수락/거절·확정·조건 조회·이행 기록은 safetyExit다. 위 비금전 명령에 영속 회원 돈 명령의 Idempotency-Key 계약을 덧붙이지 않는다. 취소는 필수 키가 있는 별도 금전 명령이며 [환불·정산 후 회수·배정 종료](F21-05_refund-clawback_prd.md)를 따른다.

현재 confirm과 cancel 모두 URL eventId를 서비스로 넘기고 실제 배정의 eventId 일치를 검사한다. ‘경로 이벤트를 무시한다’는 과거 Gap은 제거한다. 제공자 본인 조회는 인증 ID로 제한하고 타인의 accept/reject는 ASSIGNMENT_NOT_PROVIDER다.

## 상태·자격·중복 배정

| 현재 상태 | 허용 전이 |
|---|---|
| DRAFT | ASSIGNED, CANCELED |
| ASSIGNED | ACCEPTED, DECLINED, CANCELED |
| ACCEPTED | CONFIRMED, CANCELED |
| CONFIRMED | SETTLEMENT_LOCKED, CANCELED |
| DECLINED, CANCELED, SETTLEMENT_LOCKED | 추가 상태 전이 없음 |

생성 서비스는 DRAFT를 저장 결과로 노출하는 대신 ASSIGNED로 전이한다. 직접 배정에서 제공자와 요청한 호스트 ID가 같으면 즉시 ACCEPTED다. 카탈로그 자기 배정은 ASSIGNED로 생성되며 이후 본인의 조건 제안/견적 수락 처리가 자동으로 이루어진다. 일반 accept는 offeringId가 있는 카탈로그 배정을 거절한다.

중복 기준은 같은 eventId·providerUserId의 활성 배정이다. 활성은 DRAFT·ASSIGNED·ACCEPTED·CONFIRMED·SETTLEMENT_LOCKED이며 서비스 조회와 DB 생성열 유일키가 같은 집합을 사용한다. DECLINED/CANCELED 기록이 있어도 같은 제공자를 새로 배정할 수 있다. ‘한 번 배정한 조합은 영원히 재사용 불가’ 또는 ‘이벤트에 제공자 한 명만 가능’으로 쓰지 않는다. SETTLEMENT_LOCKED는 전이 종결 상태지만 활성 유일키에는 포함한다.

생성은 이벤트 공유 잠금과 호스트/공동 주최자 권한, 회원 잠금·활성 여부, 제공자 배정 가능 자격, 요청자와 제공자의 양방향 차단을 확인한다. 차단으로 새 배정을 거절할 때 앱은 까닭을 밝히지 않고 ‘지금은 이 제공자를 배정할 수 없어요.’로 안내한다. 이미 맺은 배정의 답과 취소는 차단한 뒤에도 할 수 있고 그 알림도 간다. 제공자 프로필이 없어도 활성 회원은 직접 배정 대상이 될 수 있다. 프로필이 있으면 REJECTED 또는 관리자 정지는 배정을 막는다.

배정 가능과 지급 가능은 다르다. 유료 조건 수락·유료 설정·과금·정산의 지급 자격은 VERIFIED이고 관리자 정지가 아니어야 한다. 미검증 인력·기타 상품의 게시 허용이 유료 지급 허용을 뜻하지 않는다.

## 카탈로그 상품으로 배정

서버는 eventId의 호스트 권한을 확인하고 실제 상품 제공자의 회원 상태를 잠근 뒤 상품을 다시 판정한다. ACTIVE 상품, 존재·공개 상태인 프로필, 관리자 정지 없음, 양방향 차단 없음, 활성 계정, 카테고리별 검증 조건을 검사한다.

providerUserId와 CATALOG 원천은 서버가 정한다. offering ID·버전·카테고리·제목·가격모델·기준가격·지역·속성을 스냅샷에 저장한다. 역할이 비어 있으면 카테고리 표시명을 쓰고 지정한 역할은 30자 이하다. 상품 가격은 배정의 합의 금액을 자동 수락한 결과가 아니며 별도 terms가 필요하다.

앱 상품 상세는 전달받은 eventId를 쓰거나 호스팅 이벤트 선택창을 연다. 요청 확인창은 일정 충돌을 앱이 검사하지 않으므로 직접 조율하라고 안내한다. 성공하면 토스트와 pop(true), 실패하면 해당 화면에서 오류를 표시한다. 성공 또는 커밋 가능 실패에는 배정 변경 신호를 발행한다. 상세의 ‘제공자가 수락하면 조건 협의’ 문구를 일반 accept 사용 가능의 근거로 쓰지 않는다. 카탈로그는 terms 합의로 ACCEPTED가 된다.

## 조건 버전·수락·금액 권위

새 terms는 카탈로그 offering과 알려진 스냅샷 카테고리가 있고 ASSIGNED/ACCEPTED/CONFIRMED일 때 제안할 수 있다. 직접 배정의 금액은 별도 service-fee API이며 이 terms 경로를 사용하지 않는다.

X=agreedGross는 양수, D=depositAmount는 0 이상이고 양수면 D<X다. 제공자 견적은 미래 expiresAt이 필수다. 호스트 제안과 견적은 불변 버전을 추가하고 payload가 있으면 SHA-256을 저장한다. 자기 배정은 제안/견적 시 자동 수락되지만 양수 계약금은 금지한다.

상대방 수락에는 최신 expectedTermsVersion이 필수다. 호스트 제안은 제공자가 수락하며 현재 expectedFeePolicyVersion도 맞아야 한다. 제공자 견적은 호스트/공동 주최자가 수락하고 제출 당시 정책을 사용한다. 제안자 자신을 상대방 수락자로 인정하지 않는다. 이미 수락한 버전, 만료, stale 기대값, 잘못된 상대방, 활성 무료 제외, 지급 불가 제공자를 거절한다.

수락은 acceptance의 조건 해시/수수료 정책과 배정의 agreedGross·수수료율·정책 버전·acceptedTermsVersion을 저장한다. D=0은 serviceFeeGross=X로 설정하고 기존 engagement를 취소·연결 해제한다. D>0은 engagement의 agreedProviderFee=X, requiresDeposit=true, serviceFeeGross=0으로 두며 계약금 납부는 별도다. ASSIGNED는 ACCEPTED로 바뀌고 이미 ACCEPTED/CONFIRMED이면 상태를 유지한다.

financialActivityStartedAt, 실제 금전 charge, PAID/PENDING 계약금이 있으면 새 조건 제안을 막는다. 금전 활동 뒤 환불해도 래치를 지우고 재협상하는 흐름은 아니다. 합의 총액과 계약금 적용·현재 수수료 정책은 [계약금의 정산 적용과 수수료](F21-06_engagement-prepayment_prd.md#정산-적용과-수수료)를 따른다.

현재 terms 조회는 합의됐으면 수락 스냅샷, 미합의 제공자 견적이면 제출 스냅샷, 미합의 호스트 제안이면 현재 정책으로 미리보기를 계산한다. X 전체의 예상 순액과 개별 결제 수익 합계는 반올림 단위가 달라 차이가 날 수 있다.

앱은 금액·계약금·견적 유효일을 입력하고 현재 조건 시트에서 계약 내용·예상 수수료/원천징수/순액·반올림 안내를 보여 준다. 수락은 시트에서 실제로 본 version과 feePolicyVersion을 보낸다. 제안/견적 폼에는 payload 편집 입력이 없고, 유효하지 않은 계약금 문자열은 현재 int.tryParse의 기본값 0으로 처리한다. 견적 유효일이 유효하지 않으면 expiresAt=null이 되어 서버가 거절한다. 실패 시 폼은 유지하고 성공 시 닫는다.

## 확정·종료 후 이행·통계

confirm은 ACCEPTED와 최신 terms 수락을 검사하고 CONFIRMED로 바꾼다. 이벤트 종료나 이행 완료를 이 요청이 검사하거나 기록하지 않는다. 앱 확인창의 ‘일을 마쳤다고 확정’ 문구와 서버의 계약 확정 의미를 구분한다. 서비스비 설정·본인 과금은 ACCEPTED에서도 가능하므로 ‘CONFIRMED 이후에만 결제’라는 과거 순서를 수정한다.

이행 기록은 실제 eventId 일치·호스트 권한·이벤트 종료·CONFIRMED를 요구한다. 입력은 FULFILLED/PARTIALLY_FULFILLED/NO_SHOW만 허용하며 일부 이행과 미참석은 공백 아닌 500자 이하 사유가 필수다. 정상 완료는 사유를 지운다. DISPUTED 상태에 열린 배정 분쟁이 있으면 일반 호스트 기록을 막는다.

앱은 세 결과를 선택하고 일부 완료/미참석 사유와 확인창을 거친다. 정산 전 수정 가능, 미참석은 정산 대신 취소·환불이 필요하다는 안내를 표시한다. NO_SHOW 기록 자체가 자동 취소나 자동 환불을 실행하지는 않는다. 정산의 이행 게이트는 [사전점검과 실행의 공통 판정](F21-03_provider-settlement_prd.md#사전점검과-실행의-공통-판정)을 따른다.

공개 통계는 hostUserId와 providerUserId가 다른 배정만 집계한다. fulfilledCount는 FULFILLED 건수이며 PARTIALLY_FULFILLED를 정상 완료 건수에 더하지 않는다. noShowRate는 NO_SHOW/(FULFILLED+PARTIALLY_FULFILLED+NO_SHOW), 소수점 네 자리 반올림이며 분모 0이면 null이다.

## 제공자 프로필과 검증 서류

| 공개 API 계열 | 계약 |
|---|---|
| POST/GET/PUT /api/v1/providers/me | 등록 201, 본인 조회·수정 200 ProviderProfileVo. 유형은 INDIVIDUAL/BUSINESS |
| POST /api/v1/providers/me/visibility | boolean hidden → 본인 프로필 반환 |
| POST/GET /api/v1/providers/me/documents | 제출 documents의 docType·fileId → 프로필. 조회는 List<ProviderDocumentVo> |
| GET /api/v1/providers/me/verification-history | List<ProviderVerificationHistoryVo> |
| GET /api/v1/providers/{userId} | 로그인 사용자 기준 PublicProviderProfileVo |

BUSINESS 등록은 사업자번호에서 숫자만 남긴 결과가 10자리여야 한다. 번호는 암호화 변환기로 저장하고 HMAC-SHA256 해시로 중복을 찾는다. 본인/공개 VO에는 끝 5자리만 드러나는 마스킹 값을 제공한다. 프로필 수정은 소개·상호명이며 유형/사업자번호 변경 API로 설명하지 않는다. 등록·수정·공개 변경은 닫힌 계정을 거절한다.

공개 프로필은 selfHidden, adminSuspended, 양방향 차단, 비활성 계정이면 404로 감춘다. 공개 VO에는 유형·상호명·마스킹번호·소개·검증 상태/배지·이행 통계가 있고 검증 원문 파일은 없다.

검증 제출은 NONE 또는 REJECTED/NEEDS_MORE_INFO에서만 가능하다. PENDING/VERIFIED 재제출은 거절한다. 봉인 중 NONE 최초 제출은 차단하고 반려/보완 재제출은 허용한다. 서버는 본인이 업로드한 COMPLETED·PROVIDER_DOC 파일만 받는다. 기존 ACTIVE 문서를 SUPERSEDED로 바꾸고 보관 시작 시각·파일 참조, 새 문서와 PENDING·제출/재제출 이력을 저장한다.

앱 검증 화면은 제출 문서·심사 이력과 재조회 오류 경로를 제공한다. 제출 전에 첨부 체크포인트를 requested로 저장하고 응답이 불확실하면 서류를 다시 보내기보다 제출 목록의 fileId·docType으로 결과를 확인한다. 확인되면 보관 초안을 비우고 문서·이력을 다시 읽는다. 결과 확인은 같은 파일 식별자를 찾는 방식이며 서버의 영속 돈 명령 영수증과 동일한 계약으로 취급하지 않는다. 이번에 파일 업로드나 실제 제출을 실행하지 않았다.

## 상품 공개·사진·검색

내 상품은 /api/v1/providers/me/offerings에서 생성·페이지 목록, /{offeringId}에서 조회·수정, /status에서 상태 변경, /photos에서 추가·삭제, /photos/order에서 정렬한다. 공개 로그인 카탈로그는 /api/v1/providers/offerings의 페이지 목록과 /{offeringId} 상세다. 앱은 Java Page를 PageResponse로 받고 상세는 OfferingVo다.

카테고리는 VEHICLE·VENUE·LABOR·OTHER, 가격모델은 FIXED·PER_PERSON·PER_HOUR·PER_DAY·QUOTE다. QUOTE는 basePrice=null로 저장하고 나머지는 양수 가격이 필요하다. 생성은 제목·지역·카테고리·가격모델을 요구하며 지역은 유효 시·도 코드여야 한다.

| 상태 변경 | 실제 조건 |
|---|---|
| DRAFT/PAUSED → ACTIVE | 프로필 존재, 관리자 정지 아님, 사진 1장 이상. VEHICLE/VENUE는 VERIFIED |
| ACTIVE → PAUSED | 소유자가 공개 일시 중지 |
| DRAFT/ACTIVE/PAUSED → ARCHIVED | 소유자가 보관 처리 |
| 운영자 제재 | DRAFT/ACTIVE/PAUSED → SUSPENDED, 해제는 SUSPENDED → PAUSED |

ARCHIVED/SUSPENDED는 일반 편집과 사진 변경을 막는다. ACTIVE 상품의 카테고리를 검증 필수 유형으로 바꿀 때도 검증을 다시 검사한다. 사진 추가는 본인·OFFERING_PHOTO 키를 검증하며 정렬은 전체 사진 ID의 중복 없는 완전한 순열이어야 한다.

공개 검색은 ACTIVE·숨김 아님·관리자 정지 아님·활성 계정·차단 제외를 필수 적용하고 category/regionCode/priceModel/minPrice/maxPrice/sort 및 페이지를 사용한다. 가격 정렬은 QUOTE를 뒤로 두고 생성 시각·ID로 동률을 정리한다. 공개 필터 자체가 검증·사진 조건을 모두 재판정하는 것은 아니다. 활성화 때의 사진 검사와 달리 현재 사진 삭제 함수에는 마지막 사진 삭제를 막는 검사가 없어 ACTIVE 사진 0건 경계가 남는다.

## 운영 심사·제재·원문 열람

현재 운영 코드는 community_api/admin-app 모듈이며 옛 community_admin_api를 정본으로 쓰지 않는다. 관리자 웹의 제공자 심사 목록·상세·상품 제재 화면도 구현돼 있다.

| 운영 표면 | 권한·결과 |
|---|---|
| GET /admin/v1/manage/providers 및 /{profileId} | MANAGE_PROVIDER_VERIFICATION READ로 심사 목록/상세 |
| POST /{profileId}/approve, /reject, /request-info | 같은 권한의 쓰기, 필수 멱등키. PENDING만 판정하며 반려/보완은 사유 필요 |
| POST /{profileId}/suspend, /unsuspend | 검증 상태와 별개인 adminSuspended 변경, 사유·필수 키·감사 기록 |
| GET /{profileId}/documents/{documentId}/download-url | 별도 MANAGE_PROVIDER_DOC_VIEW READ. 소속·파일 제공 가능 상태 확인 후 민감 URL 발급과 감사 기록 |
| GET /admin/v1/manage/providers/offerings, POST /{offeringId}/suspend 또는 /unsuspend | 검증 관리 READ/WRITE 구분, 변경은 사유·필수 키 |

상품 정지 해제는 ACTIVE가 아닌 PAUSED다. 다시 공개하려면 제공자가 활성화 조건을 통과해야 하므로 ‘해제 시 조건 없이 바로 공개’라는 과거 위험은 제거한다. 프로필 정지와 검증 상태, 개별 상품 제재는 별도 축이다.

관리자 웹은 조회·쓰기·원문 열람 권한을 나누고 변경 dialog에서 만든 키를 재시도에 유지한다. 심사 성공 시 상세·목록을 갱신하고 실패에도 상세를 다시 읽는다. 상품 제재 성공은 목록을 다시 읽으며 해제 후 아직 공개되지 않는다고 안내한다. 이 화면 구현을 실제 운영 권한이나 브라우저 시험 통과로 쓰지 않는다.

승인·반려·보완 요청은 PROVIDER_VERIFICATION_RESULT outbox에 결과와 profileId를 넣고 앱 알림 라우터는 검증 서류 화면으로 연결한다. 직접 배정 요청/수락/거절/확정과 조건 제안/수락도 관련 outbox 호출이 있다. 다만 providerTermsReacceptRequired의 앱 라우팅은 현재 받은 배정 목록으로 고정돼 있어, 제공자 견적을 받은 호스트에게 호스트 배정 상세로 바로 연결된다고 주장하지 않는다. 실제 알림 도착/탭 이동은 이번에 실행하지 않았다.

## 앱 상태·결과와 남은 표현 차이

배정 응답은 providerNickname/이미지, 계약·이행·금액·계약금, termsUpToDate, actions와 제공자 본인 수익/eventSummary를 지원한다. 앱은 주 행동을 서버 actions.allowed로 결정한다. 버튼 표시가 서버 명령의 최신 권한·상태 검사를 대체하지 않는다.

배정 응답의 actions에는 분쟁 제기(OPEN_DISPUTE)와 분쟁 보기(VIEW_DISPUTE)가 있고, 모임 배정 관리와 내 배정함 카드는 이 값이 허락일 때만 그 버튼을 보인다. 분쟁 제기는 제공자가 배정을 수락한 적이 있을 때 열린다. 수락한 뒤라면 취소·확정·정산 잠금이 됐어도 열리고, 수락 전의 요청 대기·거절·취소에서는 ASSIGNMENT_INVALID_STATE로 닫힌다. 같은 배정에 열린 사건이 있으면 ASSIGNMENT_DISPUTE_ALREADY_OPEN이다. 수락했다는 근거는 수락 사실 칸(ever_accepted, 수락할 때와 수락이 입증된 배정을 취소할 때 참으로 적고 되돌리지 않음)·수락 시각·확정 시각·지금 상태다. 운영 SQL은 수락·확정 시각이 있거나 지금 상태가 수락 뒤인 옛 행만 채우므로, 근거 없이 이미 취소된 옛 배정은 새 분쟁이 닫힌 채 남는다. 분쟁 보기는 사건이 있는지만 보고(없으면 상세와 같은 NOT_FOUND) 수락 이력을 섞지 않는다. 분쟁 제기 화면에서 돌아오면 목록을 다시 읽어 개설 직후 「분쟁 보기」 로 바뀐다. 개설 명령은 배정을 먼저 잠그고 당사자를 확인한 뒤 같은 판정을 다시 부르며, 당사자가 아니면 배정이 없을 때와 같은 FORBIDDEN이다. 호스트·공동호스트·제공자·과금 참가자의 기존 자격, 수락 직후 선납과 정산 뒤의 구제, 이미 열린 사건의 열람은 그대로다(2026-12-12, 알림 착지 남은 단위).

직접 생성·확정·이행·호스트 조건 변경, 제공자 수락/거절·견적·조건 수락은 성공 뒤 해당 notifier 목록을 다시 읽는다. 직접 생성 성공은 토스트와 작성 화면 이탈, 실패는 입력 보존이다. 목록 재조회 실패를 이미 성공한 변경의 롤백으로 해석하지 않는다. 금전 취소·계약금·납부·정산의 영속 키와 불확정 결과 처리 범위는 각 기능 문서를 따른다.

직접 생성 안내의 ‘금액은 정산 단계에서 확정’, confirm 안내의 ‘일을 마쳤다’, 카탈로그 안내의 일반 수락 표현은 실제 금액 설정·계약 확정·조건 수락 순서와 다를 수 있다. 이 문서는 실제 서버 경계를 정본으로 기록하며 해당 UI 문구를 수정했다고 주장하지 않는다.

## 코드 위치

<!-- source-references:start -->
서버 창구: `ServiceAssignmentController#add`, `ServiceAssignmentController#getByEvent`, `ServiceAssignmentController#myAssignments`, `ServiceAssignmentController#accept`, `ServiceAssignmentController#reject`, `ServiceAssignmentController#confirm`, `ServiceAssignmentController#proposeTerms`, `ServiceAssignmentController#submitQuote`, `ServiceAssignmentController#acceptTerms`, `ServiceAssignmentController#currentTerms`, `ServiceAssignmentController#recordFulfillment`, `CatalogAssignmentController#addFromCatalog`, `ProviderProfileController#register`, `ProviderProfileController#getMyProfile`, `ProviderProfileController#modify`, `ProviderProfileController#setVisibility`, `ProviderProfileController#submitDocuments`, `ProviderProfileController#getMyDocuments`, `ProviderProfileController#getVerificationHistory`, `ProviderProfileController#getPublicProfile`, `OfferingController#addOffering`, `OfferingController#getMyOfferings`, `OfferingController#getMyOffering`, `OfferingController#modifyOffering`, `OfferingController#changeStatus`, `OfferingController#addPhoto`, `OfferingController#deletePhoto`, `OfferingController#reorderPhotos`, `OfferingCatalogController#search`, `OfferingCatalogController#getOffering`. 함수·주소 대조는 `verification/source_reference_targets.json` 이 한다.
<!-- source-references:end -->

## 현재 제한과 확인 범위

| 분류 | 현재 경계 | 문서 처리 |
|---|---|---|
| Gap | 제공 가능 일정·예약 충돌 검사는 검토한 배정 경로에 없다. | 카탈로그 확인창의 당사자 조율 안내를 유지한다. |
| Gap | 직접 역할은 30자 자유 입력이고 상품 역할은 기본 카테고리명이다. | 제품 공통 역할 enum이 확정됐다고 쓰지 않는다. |
| Risk | 게시 가능·배정 가능·유료 지급 가능의 자격이 다르다. | 미검증 LABOR/OTHER 게시를 결제 허용으로 설명하지 않는다. |
| Risk | ACTIVE 상품의 마지막 사진 삭제 차단은 없다. | 활성화 검사와 지속적인 공개 조건을 구분한다. |
| Risk | 일부 앱 안내가 계약/이행/정산을 혼동하고 견적 알림의 호스트 경로 연결이 제한된다. | 실제 함수·입구와 표현 차이를 남긴다. |
| Risk | 조건 폼은 payload 편집이 없고 잘못된 계약금 문자열을 0으로 처리한다. | 서버 전체 입력 계약과 현재 폼을 구분한다. |
| 미검증 | 실제 등록·서류 업로드·심사·알림 수신·모바일/관리자 UI 이동을 새로 실행하지 않았다. | 소스 대조만 완료했으며 제품 통과 증거와 분리한다. |

## 수용 기준과 검증 근거

- **AC-01 입구와 봉인:** 호스트 배정 목록의 직접/카탈로그 입구, 제공자 센터와 기존 정리 경로를 봉인 설정별로 구분한다.
- **AC-02 직접 생성:** 사용자 선택·역할만 전송하고 서버 HOST_MANUAL·자기 배정 ACCEPTED·타인 ASSIGNED를 따른다.
- **AC-03 권한과 중복:** URL 이벤트·실제 제공자·활성 회원·차단 관계와 활성 상태 유일키, 취소/거절 후 재배정을 확인한다.
- **AC-04 상태 축:** 계약 전이·종료 후 이행·수익 승인을 구분하고 SETTLEMENT_LOCKED의 전이 종결/활성 유일성을 함께 유지한다.
- **AC-05 카탈로그:** 공개/검증/계정 조건을 다시 검사하고 원천·제공자·상품 스냅샷을 서버가 결정한다.
- **AC-06 조건 수락:** 버전/상대방/만료/정책·X/D·무료 제외·지급 자격·금전 래치를 확인한다.
- **AC-07 금액 권위:** D=0 직접 총액과 D>0 engagement/계약금, 예상 미리보기와 실제 수익 반올림을 구분한다.
- **AC-08 이행:** 이벤트 종료·CONFIRMED·허용 결과·일부/미참석 사유·열린 분쟁 차단과 자동 환불 부재를 명시한다.
- **AC-09 프로필과 문서:** 유형·사업자번호 보호·공개 제한·파일 소유/목적/완료·제출 상태/대체 이력을 확인한다.
- **AC-10 상품:** 카테고리/가격·페이지 검색·상태 전이·사진/정렬 조건·제재 해제 PAUSED를 따른다.
- **AC-11 운영과 알림:** READ/WRITE/민감 문서 권한·멱등키·감사·검증 결과 outbox와 실제 앱 라우팅 경계를 구분한다.
- **AC-12 결과와 제한:** 성공 뒤 목록/폼 복귀·실패 입력 유지·현재 UI 표현/입력/알림 한계를 실행 검증 없이 완료로 바꾸지 않는다.

근거는 현재 서버·회원 앱·관리자 웹 소스이며 새 제품 시험 통과 기록은 없다.
