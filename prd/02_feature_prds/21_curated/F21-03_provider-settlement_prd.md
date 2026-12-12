# F21-03. 제공자 정산 확정·주간 지급·지급 재처리 PRD

<!-- release-document: reference -->
2026-11-22 현재 서버·앱 소스 대조다. 새 제품 시험·브라우저·실기기 통과 기록이 아니다. 실행 순서는 [앞으로 할 일](../../../../docs/plan/NEXT_WORK.md)을 따른다.

## 현재 범위와 입구

호스트/공동 주최자가 배정의 정산을 확정하면 배정은 SETTLEMENT_LOCKED, 연결 수익은 APPROVED가 된다. 이후 주간 배치가 제공자의 승인 수익을 모아 미납금 상계와 지갑 지급을 처리한다. 정산 확정 응답과 지갑 실입금은 서로 다른 사실이다.

앱 호스트 배정 카드의 ‘정산’은 서버 actions에서 SETTLE.allowed=true일 때만 나타난다. 버튼을 누르면 사전점검을 다시 조회하고 executable=true일 때 확인 후 정산을 요청한다. 이미 목록에서 차단된 배정은 이 버튼이 숨겨지므로 모든 배정에 상시 사전점검 버튼이 있다고 설명하지 않는다.

제공자는 내 배정 카드에서 지급 예정·지급 완료 합계·상계·실입금·대기 이유·지급 시간을 본다. 과거 문서의 ‘readiness는 coverage만 확인’, ‘대상은 raw ID만 표시’, ‘제공자 지급 화면과 운영 재처리 경로 없음’은 현재 구현과 달라 교정한다.

## 현재 서버 계약

| 요청 | 입력·권한 | 반환 |
|---|---|---|
| GET /api/v1/events/{eventId}/assignments/{assignmentId}/settlement-readiness | 실제 배정 eventId 일치, 호스트/공동 주최자 | ServiceAssignmentSettlementReadinessVo |
| POST /api/v1/events/{eventId}/assignments/{assignmentId}/settle | 같은 범위·권한, 필수 Idempotency-Key, 본문 없음 | 200, 본문 없음 |

둘 다 PROVIDER safetyExit다. settle은 ASSIGNMENT_SETTLE 영속 회원 명령이며 사용자·명령 종류·이벤트/배정 대상·본문에 결박된 요청키로 실행/결과를 기록한다. 같은 성공 키의 재시도는 성공을 재생한다. 이미 SETTLEMENT_LOCKED인 배정을 새 키로 정산하면 현재 판정의 ASSIGNMENT_NOT_CONFIRMED로 거절한다. 서로 다른 키의 재호출과 같은 키의 응답 재생을 구분한다.

readiness VO는 ready, notReadyReason, missingBeneficiaryIds, unexpectedBeneficiaryIds와 executable, blockers, nextAction을 반환한다. blocker는 code·message·role(HOST/PROVIDER/PARTICIPANT/SYSTEM)·nullable targetUserId·targetDisplayName·BigDecimal amount다. 현재 ready와 executable은 같은 값이고 notReadyReason은 첫 blocker의 코드다.

## 사전점검과 실행의 공통 판정

목록의 SETTLE action, readiness, 실제 settle은 ServiceAssignmentSettlementService.evaluate를 공유한다. 조회는 모든 차단 사유를 모으고 실행은 첫 사유를 오류로 반환한다.

| 판정 순서 | 차단 조건과 책임 |
|---|---|
| 이벤트·배정 | 이벤트 미종료는 SYSTEM, CONFIRMED가 아니면 HOST |
| 조건·계약 연결 | 최신 terms 미수락은 PROVIDER. engagement가 있으나 requiresDeposit=false면 SYSTEM 자료 오류 |
| 제공자·이행 | 돈이 연결됐는데 지급 불가면 PROVIDER. DISPUTED는 항상 차단. 유상 또는 terms-managed 배정은 FULFILLED/PARTIALLY_FULFILLED 필요 |
| 출석·coverage | 실제 참석자가 NOSHOW_FORFEIT이면 HOST. 미커버 참가자는 PARTICIPANT, 예상 밖 coverage 대상은 HOST |
| 금전 연결 | 무료 제외 이외 행의 transactionId/creatorEarningId 누락은 SYSTEM |
| 금액·계약금 | 직접 양수 총액은 수금 합계와 같아야 한다. engagement는 PAID·미적용 계약금과 참가자 수금 합계가 약정 X와 같아야 한다 |

‘direct/legacy는 이행 게이트를 무조건 생략한다’는 과거 설명도 수정한다. serviceFeeGross>0, engagement/requiresDeposit 또는 실제 금전 coverage가 있으면 이행 완료가 필요하다. 돈이 없고 terms도 없는 배정만 이행 완료 검사를 생략하며 DISPUTED는 그 경우에도 차단한다.

nextAction은 첫 사유에 따라 WAIT_EVENT_END, CONFIRM, ACCEPT_TERMS, RESOLVE_DISPUTE, RECORD_FULFILLMENT, COLLECT_PARTICIPANTS, PAY_DEPOSIT, VERIFY_PROVIDER, CONTACT_SUPPORT이며 모두 통과하면 SETTLE다. 여러 사유 중 하나를 해결했다고 나머지가 자동 해소되는 것은 아니다.

공통 판정이 있어도 조회는 실행 예약이 아니다. 조회 뒤 출석·배정·지급 자격이 바뀔 수 있고 실제 승인 포트가 수익 행의 존재·상태·소유자·원천까지 잠금 후 다시 검증한다. readiness=true를 원자적 실행 성공 보장으로 쓰지 않는다.

## 출석 집합·금액·계약금

활성 coverage는 canceledAt이 없는 행이다. expected는 실제 출석자에서 제공자를 제외하고 NOSHOW_FORFEIT beneficiary를 더한 집합, covered는 활성 coverage beneficiary 집합이다. missing=expected−covered, unexpected=covered−expected를 ID 순으로 정렬해 반환한다. 단순 인원 수가 같아도 다른 사람이 커버됐으면 정산하지 않는다.

FREE_EXCLUDED도 집합 coverage에는 포함하고 금전 합계에는 제외한다. 같은 참가자의 추가 납부 여러 행은 집합에서는 한 사람이고 금전 합계에는 각각 포함한다. 실제 출석자가 노쇼 몰수로 표시돼 있으면 집합이 같더라도 ASSIGNMENT_BENEFICIARY_ATTENDED로 차단한다. 실제 출석의 FIXED 체크인/일반 ATTENDING 구분은 [종료 후 자동 1/N 납부](F21-02_participant-fee-charge_prd.md#종료-후-자동-1n-납부)와 같은 정책을 쓴다.

engagement 없는 양수 serviceFeeGross는 Σ금전 coverage=X가 필요하다. engagement가 있으면 계약금 PAID·applicationType=null 행을 찾고 참가자 수금 C+계약금 D=agreedProviderFee를 검사한다. 누락 계약/계약금과 금액 불일치를 readiness에서도 표시한다. 금액 blocker의 amount는 X−현재 합계라서 과수금이면 음수이며, 개인별 미납액은 이 응답이 계산하지 않는다.

계약금이 아직 적용되지 않았으면 실행 중 계약금 수익을 만들고 해당 prepayment ID도 유효 원천에 포함한다. 배정 잠금과 수익 승인, APPLIED_TO_PROVIDER 적용은 같은 트랜잭션이다. 조건과 반올림은 [계약금의 정산 적용과 수수료](F21-06_engagement-prepayment_prd.md#정산-적용과-수수료)를 따른다.

## 수익 승인과 실제 지급

approveAssignmentEarnings는 요청 수만큼 수익 행을 잠갔는지 확인한다. 모든 수익이 SERVICE_ASSIGNMENT·PENDING·회원 소유·미종결이고 같은 제공자 소유이며 sourceId가 현재 charge/prepayment ID 집합에 속해야 APPROVED로 바꾼다. 금전 행이 없는 무료 배정은 수익 승인 호출 없이 배정 잠금만 가능하다.

주간 배치 기본 cron은 0 0 3 * * MON이며 curated.settlement.batch-cron으로 변경 가능하다. @Scheduled에 zone이 없으므로 월요일 03:00을 UTC/KST로 단정하지 않는다. Redisson 분산락을 최대 5초 기다리고, 락을 얻지 못하면 건너뛴다.

APPROVED·SERVICE_ASSIGNMENT의 제공자별로 REQUIRES_NEW 지급을 수행한다. 관리자 정지 상태는 사전 확인하고 지갑 행 잠금 뒤 DB에서 다시 확인한다. 정지면 ON_HOLD를 기록하며 다른 제공자는 계속 처리한다. 지급 후보를 잠근 뒤에도 승인 상태·원천·실제 소유자를 재확인하며 대상이 없어지면 지급 없음 결과다.

실지급은 공통 CreatorPayoutCommand가 지갑·수익 잠금, 환불 미납금 상계, 순입금과 원장, PAID 전환을 처리한다. 명목 순수익과 실제 입금은 다를 수 있고 전액 상계라면 실제 입금은 0일 수 있다. 성공한 payout batch와 수익별 nominalNetAmount/offsetAllocatedAmount/paidContributionAmount를 같은 지급 트랜잭션에 기록한다.

지급 완료 outbox는 제공자에게 명목 순수익과 건수, 미납금 우선 상계 안내를 보낸다. 상계가 있으면 상계액·실입금 안내를 별도로 보낸다. ‘알림 금액=지갑 입금액’으로 해석하지 않는다. 알림 enqueue 호출을 실제 푸시 수신 시험 통과로 취급하지 않는다.

지급 완료 알림(PROVIDER_SETTLEMENT_PAID)의 자료 transactionId에는 그 지급의 지갑 거래 번호를 싣는다. referenceId는 지금처럼 지급 묶음 번호다. 미납금이 모두 상계돼 실입금이 0원이어도 참조 거래가 있어 번호가 실린다. 앱은 번호가 있으면 금액과 관계없이 지갑의 그 거래 상세로 보내고, 번호가 없는 옛 알림만 지금처럼 내 배정함으로 보낸다. 주간 지급과 수동 재시도 모두 알림은 지급과 같은 트랜잭션에서 지급 묶음마다 한 번 쌓인다(2026-12-12, 알림 착지 남은 단위).

## 실패·보류 기록과 운영 재처리

지급 예외는 실패 건의 지급 트랜잭션을 롤백하고 별도 트랜잭션에 FAILED와 안정된 오류 코드를 기록한다. 이미 지급된 시도 행만 남았으면 실패 묶음을 만들지 않는다. 실패/보류 기록 자체가 실패하면 로그에 남고 다른 제공자 처리는 계속한다. 배치 success 카운터는 예외 없이 반환한 호출 수이므로 실제 입금 건수 집계로 쓰지 않는다.

운영 API는 /admin/v1/manage/provider-payouts의 상태별 목록·묶음 상세와 /{batchId}/retry를 제공한다. 조회는 MANAGE_SETTLEMENT READ, 재시도는 쓰기 권한과 필수 멱등키·사유 본문을 사용한다. 공개 API의 /api/internal/provider-payouts/{batchId}/retry로 위임해 같은 지급 코어를 실행한다. 회원 앱이 운영 지급 재시도를 호출하는 흐름은 아니다.

재시도는 FAILED 원본만 허용하고 이미 재시도 자식이 있으면 중복 예약을 거절한다. 기존 수익 집합을 보존한 PROCESSING 자식을 먼저 예약하고 성공/실패 결과를 그 행에 기록한다. ON_HOLD는 FAILED 재시도 대상과 다르다. 재시도 중 다시 실패해도 결과 행을 반환할 수 있으므로 HTTP 200만으로 지급 성공을 판단하지 않는다.

재시도 경로에는 지갑 거래 없이 10분 넘게 PROCESSING에 머문 원본/직접 자식을 PAYOUT_INTERRUPTED 실패로 복구하는 처리가 있다. 이것을 자동 주기 복구 잡이라고 설명하지 않는다. 내부 API는 대상 경로·운영자·본문을 포함한 검증 멱등 실행을 사용하며 운영자 재시도 성공은 저장된 묶음 상태와 실제 입금액으로 판정한다.

## 제공자 본인 지급 표시

서버 내 배정 응답은 본인 charge 수익과 engagement의 적용된 계약금 수익을 배정별로 집계한다. PENDING/APPROVED의 net 합계가 expectedNetAmount, PAID의 net 합계가 paidNetAmount다. REFUNDED/REVERSED는 이 집계 대상에서 빠지므로 과거 지급 전체 이력을 보존하는 영수증 목록과는 다르다.

offsetAmount와 actualPaidAmount는 성공한 지급 묶음의 해당 수익별 배분 합계다. 과거 PAID 수익에 지급 묶음이 연결되지 않으면 paidNetAmount는 있어도 실제 입금/상계 집계는 0일 수 있다. lastPaidAt은 PAID 수익 updatedAt의 최댓값이며 별도의 은행 입금 시각이 아니다.

대기 순수익이 양수일 때 사유는 ON_HOLD 기록, FAILED 기록, PENDING 존재, 나머지 지급 대기 순으로 정한다. 이 사유는 연결된 묶음 이력에 기반하며 현재 계정 정지 상태를 매번 직접 읽어 만든 값은 아니다. 수익이 없으면 0 합계와 사유 없음으로 채운다.

앱은 이를 ‘지급 예정’, ‘미납금 갚기’, ‘실제 입금’, ‘지급 완료 합계’, 대기 이유, 지급 시간으로 표시한다. 배정 상태 SETTLEMENT_LOCKED의 라벨은 ‘지급 확정’이다. 제공자 수익 요약이 없다는 과거 Gap을 유지하지 않는다.

## 앱 정산 요청·안내·복귀

정산 버튼을 누른 뒤 새 readiness가 막히면 blocker별 담당 역할·설명·존재하는 대상 이름·금액을 알림창에 표시한다. 이름이 없으면 raw ID로 대체 표시하지 않는다. 응답 nextAction과 targetUserId를 받아도 이 알림창은 직접 해결 버튼으로 연결하지 않는다. 개인 미납액은 응답에 없으며 금액 차이를 개인 청구액으로 쓰지 않는다.

executable=true면 확인창 뒤 영속 회원 명령으로 settle을 보낸다. 확인창의 ‘지급을 시작할까요?’ 문구는 현재 구현의 문구일 뿐 즉시 지갑 입금을 보장하지 않는다. 성공 토스트는 ‘정산이 요청되었습니다’이고 배정 화면에 머무른다. 실패는 오류 토스트를 표시한다.

성공 또는 커밋 가능 실패/결과 미확정이면 assignmentsChanged(eventId)를 발행한다. 이 요청은 지갑 실지급이 아니므로 여기서 지갑 변경 신호를 발행하지 않는다. 실제 전송 동안 행동별 로딩을 표시하고 다른 행동을 비활성화한다. readiness 조회·확인창 단계 자체에는 같은 _running 보호가 없으므로 모든 준비 단계가 단일 실행이라고 과장하지 않는다. 돈 명령의 같은 의도 동시 실행·키 보관 규칙은 [계약금 요청키와 앱 결과 처리](F21-06_engagement-prepayment_prd.md#요청키와-앱의-결과-처리)를 따른다.

여러 회차의 독립 성공/실패와 재요청 범위는 [정기모임 제공자 배정·묶음 정산](F21-07_regular-meeting-bulk_prd.md)을 따른다. 정산 뒤 환불과 미납금 원천은 [환불·정산 후 회수·배정 종료](F21-05_refund-clawback_prd.md)를 따른다.

## 코드 위치

<!-- source-references:start -->
서버 창구: `ServiceAssignmentController#settlementReadiness`, `ServiceAssignmentController#settle`. 함수·주소 대조는 `verification/source_reference_targets.json` 이 한다.
<!-- source-references:end -->

## 현재 제한과 확인 범위

| 분류 | 현재 경계 | 문서 처리 |
|---|---|---|
| Risk | 공통 evaluate를 쓰지만 조회 후 변경과 잠금 뒤 수익 검증 실패가 가능하다. | ready/executable을 실행 예약으로 쓰지 않는다. |
| Gap | 목록에서 정산이 차단되면 버튼이 숨겨지고, 재조회 차단 알림창에도 직접 해결 버튼이 없다. | 상시 사전점검 입구·자동 nextAction 이동을 주장하지 않는다. |
| Risk | 정산 확인의 지급 표현·명목 금액 알림은 실입금과 다를 수 있다. | 승인, 상계, 실제 지급을 구분한다. |
| Risk | 본인 수익은 현재 대상 상태와 연결된 지급 이력 집계다. | 과거 지급 전체·현재 정지 상태·은행 입금 시각으로 확대하지 않는다. |
| Risk | 실패 기록 자체가 실패하면 로그만 남을 수 있고 재시도 200도 FAILED일 수 있다. | 운영 묶음 상태·오류·실입금으로 결과를 확인한다. |
| 미검증 | 락 경합·응답 단절·실제 배치·운영 재시도·앱 복귀를 이번에 실행하지 않았다. | 소스 대조와 제품 시험 통과를 구분한다. |

## 수용 기준과 검증 근거

- **AC-01 계약과 키:** 호스트 범위·safetyExit·필수 키·200 void와 같은 키 재생/새 키 상태 거절을 구분한다.
- **AC-02 공통 판정:** 목록 action·readiness·settle이 같은 evaluate를 사용하고 전 사유/첫 오류의 차이를 유지한다.
- **AC-03 실제 출석:** 제공자 제외·노쇼 포함과 실제 참석 충돌, 무료/취소 coverage, 같은 인원 다른 신원을 판별한다.
- **AC-04 이행과 돈:** 유상 direct도 완료 이행을 요구하며 DISPUTED·최신 조건·제공자 자격을 확인한다.
- **AC-05 금액과 계약금:** 직접 X 또는 C+D=X, 계약금 연결과 수익 원천·소유자·상태를 승인 전에 확인한다.
- **AC-06 지급:** 주간 설정·분산락·제공자별 트랜잭션·잠금 뒤 정지 확인·상계·실입금·지급 배분 기록을 구분한다.
- **AC-07 실패 재처리:** FAILED/ON_HOLD/PROCESSING, 재시도 예약·원래 수익 집합·중복 거절·중단 복구와 실패 결과 행을 따른다.
- **AC-08 본인 집계:** 예정 순액·지급 명목액·성공 배분 상계/실입금·대기 사유·시간의 원천과 한계를 표시한다.
- **AC-09 앱 입구:** allowed 버튼→재조회→사유 알림 또는 확인→실행→목록 갱신 순서를 따르고 없는 조치 CTA를 추가 설명하지 않는다.
- **AC-10 결과 안내:** SETTLEMENT_LOCKED/APPROVED/PAID, 토스트·outbox·실수신을 서로 다른 증거로 취급한다.

근거는 현재 서버·앱 소스이며 새 제품 시험 통과 기록은 없다.
