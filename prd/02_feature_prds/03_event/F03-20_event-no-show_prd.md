# F03-20. 이벤트 노쇼 관리 PRD

<!-- release-document: reference -->
> **문서 구분: 기능·설계·절차 참고 문서.** 현재 작업 순서는 [앞으로 할 일](../../../../docs/plan/NEXT_WORK.md)을 따른다. 2026-11-22 소스 대조이며 제품 시험·실제 기기·금전 처리 실행 결과가 아니다. 별도 units 문서 없이 현재 서버와 앱 소스를 기준으로 관리한다.

## 결론

노쇼 확정, 모임 안에서의 소명, 소명을 받아들이지 않기, 확정 취소, 사후 환불 조정은 서로 다른 작업이다. 소명은 본인과 데려온 게스트에 대해 확정 후 7일 이내 한 번 접수하며, 서버가 canAppeal과 마감 시각을 내려준다. 통합 분쟁 접수·플랫폼 운영자 판정은 기본 설정에서 닫혀 있다.

이전 문서의 **게스트 소명 누락, 기한과 무관한 소명 버튼, 단일 확정의 환불 대기 제외 누락, URL 모임 ID 미검증, 환불 조회 무권한·공동호스트 세부 권한 누락, 참가자 조정 알림 부재**는 현재 구현과 맞지 않는다. 사후 환불 금액도 최초 원결제 하나의 비율이 아니라 최초·추가 지갑 결제 각각의 남은 유료·무료 금액으로 나눠 처리한다.

## 코드 위치

서버: EventNoShowController·EventNoShowResponseService·EventNoShowService, NoShowTransitions·NoShowPlatformDecisionGuard, EventAttendanceManagerGuard·EventAttendanceActions·ParticipationRowLock, RefundPolicyController·NoShowRefundService, EventNoShowEligibilityAdapter·RefundAccessPolicy·RefundAccessEventAdapter, ApplicationRefundPreviewService·RefundPolicyService·PointSplit, EvidenceFileValidator와 관련 요청·응답 객체.

앱: attendee_list_screen.dart·no_show_manage_section.dart·no_show_appeal_sheet.dart, event_no_show_api.dart·event_no_show_provider.dart, no_show_refund_screen.dart·no_show_refund_form_provider.dart, no_show_adjustment_screen.dart·my_no_show_adjustment_provider.dart, event_participation_hub.dart, dispute_case_api.dart·dispute_routes.dart·notification_router.dart.

<!-- source-references:start -->
서버 창구: `EventNoShowController#confirm`, `EventNoShowController#confirmBatch`, `EventNoShowController#list`, `EventNoShowController#appeal`, `EventNoShowController#appealEvidenceDownloadUrl`, `EventNoShowController#overturn`, `EventNoShowController#rejectAppeal`, `RefundPolicyController#createNoShowRefund`, `RefundPolicyController#getNoShowRefund`, `RefundPolicyController#getMyNoShowAdjustment`, `RefundPolicyController#getMyNoShowAdjustmentEvidenceDownloadUrl`, `RefundPolicyController#preview`. 함수·주소 대조는 `verification/source_reference_targets.json` 이 한다.
<!-- source-references:end -->

## 입구와 권한

| 사용자와 목적 | 현재 앱 경로와 서버 판정 |
| --- | --- |
| 출석 관리자의 일괄 확정 | 참석자 목록의 노쇼 관리 영역. 모임 actions.confirmNoShowBatch.allowed가 참일 때 버튼 제공 |
| 관리자의 기존 노쇼 판정 | 같은 영역의 행에서 확정 취소, APPEALED의 소명 거절. 서버는 상세 열람과 출석 관리 권한 검사 |
| 본인·내 게스트의 소명 | 참석자 목록의 내 상태에서 partyOwnerUserId가 본인인 모든 행을 표시. canAppeal일 때 직접 소명 시트 |
| 관리자의 사후 환불 | 노쇼 행의 실제 applicationId로 환불 화면 이동. 라우트는 환불 관리 접근 검사, 서버도 별도 환불 권한 검사 |
| 참가자의 사후 조정 확인 | 모임 상세의 ‘노쇼 조정 기록’ 또는 조정 알림에서 본인 기록 화면 이동 |
| 회원 단건 확정 | 분쟁 상세의 호스트 조치 시트에 userId로 confirm하는 호출이 남아 있음. 참석자 목록의 개별 게스트 선택 기능으로 설명하지 않음 |

출석 관리 권한은 호스트, canManageAttendance가 있고 위임 권한이 제한되지 않은 공동호스트, 클럽 EVENT_ATTENDANCE_MANAGER 권한 판정이다. 사후 환불은 호스트, canHandleRefundIssue가 있고 위임 권한이 제한되지 않은 공동호스트, 클럽 EVENT_REFUND_MANAGER 권한 판정이다. 두 권한을 같은 것으로 취급하지 않는다.

목록 조회는 출석 관리자에게 전체 행, 그 외에는 본인과 자기 게스트 행만 반환한다. 사후 환불의 신청별 조회는 모임 소속과 신청자 본인 또는 환불 관리자 권한을 검사한다. 본인 조정 조회는 로그인 사용자의 신청으로 기록을 찾아 소속·신청자를 다시 확인한다.

## 단건·일괄 확정과 동시 처리

확정은 모임을 잠그고 권한을 확인한 뒤 개최 여부를 검사한다. OPEN 또는 CLOSED이며 시작 시각에 도달한 모임만 가능하고 종료 시각 상한은 없다. 시작 전·취소 모임은 EVENT_NO_SHOW_NOT_ALLOWED다.

단건 입력은 userId 또는 attendanceId 중 하나 이상이다. 둘 다 있으면 attendanceId를 우선하고 해당 행의 모임 소속을 검사한다. 회원 행은 회원 처리로 이어지며 게스트는 참석 행 번호로 식별한다. 기존 노쇼가 있으면 같은 행을 반환해 중복 생성하지 않는다. 이미 번복된 행을 재확정하는 명령으로 해석하지 않는다.

새 확정은 ATTENDING·미체크인을 검사하고 참가 행·신청 관련 잠금 뒤 최신 상태를 다시 본다. **단건 회원·단건 게스트·일괄 모두 환불 대기 신청자를 제외**한다. 게스트는 데려온 회원의 신청 상태가 기준이다. 일괄은 새로 만든 행만 List로 반환하고 기존 확정·체크인·환불 대기·잠금 뒤 참석이 아닌 행을 건너뛴다.

사유 글은 500자, 사유 코드는 40자, 증빙은 최대 5개다. 확정 사유 자체는 선택이며 소명·판정 사유의 필수 조건과 다르다. 증빙은 소유자·업로드 완료·허용 용도를 검사하고 파일 참조를 남긴다. 공통 검증기는 EVIDENCE와 REVIEW 용도를 허용한다. 확정 기록의 actor role은 호스트 EVENT_HOST, 출석 권한을 가진 다른 관리자 ADMIN, 내부 시스템 호출 SYSTEM이며 감사 로그의 세분 역할과 구분한다.

## 소명과 판정 상태

| 현재 상태 | 요청과 결과 |
| --- | --- |
| CONFIRMED | 권리 주체가 기한 안에 직접 소명하면 APPEALED |
| APPEALED | 출석 관리자가 사유와 함께 거절하면 CONFIRMED로 돌아가며 appealRejectedAt·사유를 남김 |
| CONFIRMED 또는 APPEALED | 출석 관리자가 사유와 함께 확정을 취소하면 OVERTURNED |
| OVERTURNED | 다시 소명·번복할 수 없는 최종 상태 |
| 거절 기록이 있는 CONFIRMED | 같은 노쇼 재소명 불가. 단순 CONFIRMED와 구분 |

권리 주체는 회원 userId, 게스트 ownerUserId다. 직접 소명은 비공백 사유 500자 이내, 선택 증빙 최대 5개, 정확히 EVENT_NO_SHOW:{noShowId}인 appealCaseId를 보낸다. 앱이 이 식별자를 만들며 외부 발급을 기다리지 않는다. 이 문자열이 통합 분쟁 사건 생성 완료를 뜻하지 않는다.

확정 시각+7일을 **지난 경우** 마감이며 확정 시각이 없으면 닫힌 것으로 처리한다. 응답의 canAppeal은 본인·CONFIRMED·거절 기록 없음·기한 안 조건을 합친다. 앱은 이 값을 따라 버튼을 열고 마감·거절·검토 중·취소 상태를 구분한다. 시트는 사유가 없거나 첨부 업로드 중이면 제출을 막고, 결과가 성공일 때 닫으며 실패하면 입력을 유지한다.

소명·확정 취소·소명 거절은 행을 잠그고 URL eventId와 행의 소속을 확인한다. 다른 모임의 noShowId로 바꾸면 없는 노쇼 오류다. 소명 증빙 다운로드는 소속·조회 권한·해당 행에 연결된 파일인지 검사한다. 증빙 파일 번호만 안다고 임의 파일을 내려받을 수 있는 계약이 아니다.

NoShowStatus는 CONFIRMED·APPEALED·OVERTURNED 세 값이고, 본인 조정 기록의 소명 표시 상태는 OPEN·APPEALED·OVERTURNED·REJECTED·DEADLINE_PASSED로 더 세분화한다. 앱에는 미지원 노쇼 상태용 UNKNOWN이 별도로 있다.

## 확정 취소와 출석·제재의 관계

최근 노쇼 횟수는 지정 일수 안에 생성된 CONFIRMED·APPEALED 회원 행과 본인이 데려온 게스트 행을 합산한다. OVERTURNED는 제외한다. 소명 접수만으로 노쇼 횟수가 제거되지는 않는다.

회원 노쇼 번복에서는 개최된 모임이고 정정 체크인 자격이 있을 때 NOSHOW_OVERTURN 체크인을 같은 트랜잭션으로 만든다. 기존 체크인·참석 이탈·환불 대기 등 잠금 뒤 조건에 따라 생성하지 않을 수 있다. 게스트는 정정 체크인을 만들지 않는다. 따라서 모든 번복이 무조건 새 출석 기록을 만든다는 옛 설명을 쓰지 않는다. 실제 출석 정정과 금전 환불도 별개다.

플랫폼 판정 설정 community.no-show.platform-decision-enabled의 기본값은 false다. 이 기본에서는 플랫폼 사건 발행, 시스템 운영자 번복, 통합 분쟁의 노쇼 이의 접수를 열지 않는다. 호스트·클럽 출석 관리자가 모임 안에서 판단하는 흐름이 현재 앱 경로다. 기본값을 운영 환경의 실제 설정 확인으로 확대하지 않는다.

## 사후 환불 대상과 권한

사후 조정 POST는 Idempotency-Key가 필수이며 같은 신청에 조정 기록 한 번을 허용한다. 모임 → 신청 → 신청자의 참석 행 차례로 잠근 뒤, 노쇼 행의 환불 버튼 표지와 같은 판정으로 환불 관리 권한·실제 노쇼·기존 조정 유무를 다시 확인하고 그다음 증빙을 본다(기존 조정이 증빙 오류보다 먼저 거절된다)(2026-12-12, 알림 착지 남은 단위). 이미 존재하는 기록을 새 요청으로 또 만들면 NO_SHOW_REFUND_DUPLICATE다. 동일 키 재생은 저장한 기록 번호로 권한을 다시 확인해 응답한다.

대상 자격은 개최된 OPEN·CLOSED 모임, APPROVED 신청, 실제 ATTENDING 회원 행, **회원과 소유 게스트 중 아무도 체크인하지 않은 상태**다. 현재 판정은 이 참석 사실을 사용하며 EventNoShow의 CONFIRMED 행 존재나 noShowId를 필수로 요구하지 않는다. ‘실제 미참석 검사 없음’과 ‘노쇼 확정 행이 있어야 함’ 모두 현재 계약과 다르다. 게스트 한 명만 빠졌지만 다른 일행이 체크인한 신청 전체를 이 창구로 환불할 수 있다고 설명하지 않는다.

노쇼 관리 목록의 각 행에는 서버가 「이 조회자가 이 신청을 사후 조정할 수 있는가」 를 actions.adjustRefund로 싣는다. 판정 차례는 환불 집행 권한(출석 관리 권한과 따로, 없으면 FORBIDDEN) → 위 실제 노쇼 조건(아니면 NO_SHOW_REFUND_NOT_ELIGIBLE) → 같은 신청의 기존 조정 기록(0원 기록도 한 건, 있으면 NO_SHOW_REFUND_DUPLICATE)이다. 신청 번호가 없는 행은 APPLICATION_NOT_FOUND다. 표지는 주 DB에서 잠그지 않고 읽고, 사후 조정 명령은 모임 → 신청 → 신청자의 참석 행을 잠근 뒤 같은 판정 함수를 다시 부른다. 그래서 표지를 본 뒤 일행이 체크인하거나 번복 정정 체크인이 생기면 명령이 같은 코드로 거절하고, 기존 조정 확인은 증빙 검사보다 앞선다. 앱은 신청 번호가 있어도 이 표지가 허락일 때만 「사후 환불」 버튼을 보이고, 소명 중인 행에서는 「받아들이지 않기」·「노쇼 취소」 뒤에 둔다. 신청자도 읽는 환불 미리보기의 허용값은 이 버튼의 근거로 쓰지 않는다(2026-12-12, 알림 착지 남은 단위).

조정은 수동 금액을 사용하고 기존 귀책별 자동 환불률을 적용하지 않는다. 다만 NO_SHOW_POST_ADJUSTMENT는 현재 미리보기와 실제 원결제별 배정에서 사용하는 분기다. enum에만 남아 있다는 옛 설명은 제거한다.

## 환불 가능액과 금전 처리

상한은 최초·추가 지갑 결제 각각에서 이미 환불된 금액을 뺀 **남은 유료+무료 금액의 합**이다. 양수 요청에 지갑 원결제가 없거나 상한을 넘으면 거절한다. 원거래 번호 오름차순으로 요청액을 나눠 배정하고 각 거래의 남은 유료 비율을 사용해 유료 환불액을 버림 계산하며 나머지를 무료 환불액으로 둔다. 최초 원결제 총액 하나의 비율로 전체를 나누지 않는다.

배정마다 지갑 환불·정산 후처리에 같은 유료/무료 금액을 넘기고 해당 결제 행의 환불 누계를 갱신한다. 양수 환불은 완료된 PaymentRecord도 남긴다. 저장 시에는 관련 결제·정산·지갑을 잠그고 남은 금액을 다시 읽으므로 미리보기 숫자가 최종 승인 근거는 아니다.

0원은 유효한 조정이며 지갑 환불·PaymentRecord·정산 환불 호출 없이 기록과 결과 알림을 만든다. releaseTicket을 요청했다면 0원에도 개최권 해제를 시도할 수 있다. 실제 보유권이 해제됐는지를 ticketReleased로 기록하며, 해제 예외를 삼키고 환불 성공으로 계속하는 옛 best-effort 설명은 현재 코드에 맞지 않는다.

## 환불 폼과 조회의 구분

앱은 실제 applicationId로 NO_SHOW_POST_ADJUSTMENT 미리보기를 읽고 grossPaid에 담긴 현재 상한을 표시한다. 조회 중·실패 시 금액을 0으로 가정해 폼을 열지 않으며 재시도 입구를 제공한다. 폼은 음수·상한 초과·사유 코드 미선택·긴 사유·증빙 수를 검사하고 첨부 업로드 중 제출을 막는다.

환불 명령은 공통 금전 요청 저장소를 통해 필수 키를 보낸다. 성공 또는 이미 기록됐을 수 있는 결과에는 지갑 갱신 신호를 보내고 개최권 요청이 있으면 그 조회도 갱신한다. 성공 후 이전 화면으로 돌아오면 노쇼 목록을 다시 읽는다. 조정이 노쇼 상태를 자동 번복하거나 참가 상태를 취소하는 명령은 아니다.

호스트의 신청별 기존 조정 GET은 서버에 있으나 현재 앱의 DisputeCaseApi에는 이 GET이 없다. 참가자용 본인 조정 GET과 증빙 GET은 연결돼 있다. ‘아무 조회 화면도 없다’와 ‘호스트가 기존 제출을 모두 조회할 수 있다’는 설명을 모두 피한다.

## 결과 알림과 참가자 조정 기록

노쇼 확정은 회원 또는 게스트를 데려온 사람에게 기한을 알리고, 직접 소명은 호스트에게 알린다. 소명 거절·확정 취소도 당사자에게 결과를 알린다. 이 알림은 해당 모임 참석자 목록으로 연결된다. 자기 자신이 행위자인 결과 등 알림 생략 조건은 서비스 판정을 따른다.

사후 조정은 양수일 때 EVENT_PREPAYMENT_REFUNDED와 NO_SHOW_ADJUSTMENT 유형, 0원일 때 EVENT_NO_SHOW_ADJUSTMENT_RECORDED를 기록한다. 두 경로 모두 본인 ‘노쇼 조정 기록’ 화면으로 연결된다. 현재는 UUID를 통합 분쟁 사건처럼 생성해 보여주는 흐름이 아니다.

본인 기록은 금액·사유·시각·공개된 자료와 본인/소유 게스트의 노쇼 목록을 보여준다. 0원은 ‘환불 없이 기록’으로 구분하며 기록이 없으면 빈 상태, 조회 오류는 재시도로 표시한다. 조정 화면에서도 소명 가능 행은 같은 직접 소명 시트를 사용하고 결과 뒤 조정 기록과 노쇼 목록을 다시 읽는다.

공개 범위가 PARTIES 또는 ALL인 자료만 참가자 응답과 다운로드 대상으로 내린다. HOST_ONLY는 참가자에게 파일 번호를 주지 않는다. ALL이라는 값이 익명 공개 다운로드 권한을 뜻하지 않는다. 현재 환불 폼의 선택지는 참가자에게도 공개(PARTIES)와 호스트만(HOST_ONLY)이며 ALL은 계약·모델에 남아 있다.

모임 상세는 신청 이력이 있고 시작 시간이 지난 경우 본인 조정을 조회하며 기록 또는 최초 조회 오류가 있으면 조정 기록 입구를 남긴다. 알림 저장·화면 경로 존재를 실제 푸시 수신·잔액 갱신 실행 검증으로 설명하지 않는다.

## API 응답과 재전송

노쇼 단건 명령은 EventNoShowVo, 일괄·목록은 List<EventNoShowVo>다. 소명·번복·소명 거절은 선택 Idempotency-Key를 받아 기록 번호를 저장하고 현재 권한·소명 가능 여부로 응답을 다시 만든다. 앱 키는 세션에 묶인 메모리 저장소이며 계정 세션 변경 시 비운다. 성공·이미 기록된 결과의 재조회와 앱 재시작을 넘는 영구 보존은 다른 보장이다.

사후 조정 생성은 HTTP 201·NoShowRefundVo, 신청별 조회는 같은 VO, 본인 조회는 공개 자료·본인 노쇼를 포함한 MyNoShowAdjustmentVo다. 증빙 조회는 다운로드 URL 응답이다. reasonCode는 서버의 길이 제한 String이고 앱의 4개 사유 값은 입력 선택지다. confirmedByRole도 앱은 String으로 받으며 서버 enum에 없는 값이 자동으로 null로 바뀐다고 단정하지 않는다.

## 현재 제한과 확인 범위

| 구분 | 확인된 경계 | 영향 | 후속 판단 |
| --- | --- | --- | --- |
| Gap | 호스트 신청별 조정 GET은 앱 API·기존 내역 화면에 미연결 | 이미 조정한 신청인지 미리 확인하는 흐름 부족 | 본인 조회와 구분해 관리자 이력 연결 판단 |
| Gap | 참석자 목록은 일괄 확정·기존 행 판정 중심, 게스트 단건 attendanceId 호출 UI 없음 | 단건 API 지원을 모든 앱 입구 구현 완료로 볼 수 없음 | 개별 대상 선택의 제품 범위 판단 |
| Gap | 환불 폼은 미리보기 grossPaid만 읽고 allowed·불가 사유를 소비하지 않음 | 부적격의 0원 상한에서 0원 제출이 열릴 수 있으나 서버 최종 자격 검사에서 거절 | 불가 사유 안내와 기존 조정·대상 상태 표시 개선 |
| Risk | 노쇼 상태와 실제 미참석 기반 환불 자격, 출석 정정과 환불은 별도 | 소명·번복·0원 조정을 같은 완료로 안내하면 오해 | 작업별 상태·잔액·개최권 결과 구분 |
| Risk | 서버 사유 코드는 자유 문자열, 앱 사유 선택지는 고정 목록 | 새 사유가 앱에서 ‘기타’로 표시될 수 있음 | 계약 확장 시 양쪽 표시를 함께 검토 |
| 미검증 | 기본 플랫폼 설정·소스·선택한 시험 단언 대조 | 실제 운영 설정·동시 요청·지갑/정산·푸시·기기 왕복은 이번 실행 근거 없음 | 해당 실행 기록으로 별도 판정 |

## 수용 기준과 검증 근거

- **AC-01 개최·권한:** 권한 확인 뒤 OPEN/CLOSED와 시작 시각을 검사하고 출석 관리·환불 관리 권한을 분리한다.
- **AC-02 단건 식별:** 회원/참석 행 소속을 검사하고 같은 회원·게스트의 기존 노쇼를 중복 생성하거나 번복 상태를 재확정하지 않는다.
- **AC-03 최신 상태:** 단건·일괄에서 잠금 뒤 참석·체크인·환불 대기를 다시 확인하며 게스트도 주인의 환불 대기를 따른다.
- **AC-04 조회 범위:** 출석 관리자는 전체, 참가자는 본인과 소유 게스트만 조회한다. 환불 GET도 모임 소속·조회자 권한을 검사한다.
- **AC-05 직접 소명:** 본인과 게스트에 같은 모임 안 소명 경로를 제공하고 사유·증빙·정확한 식별자를 검사한다.
- **AC-06 기한과 재소명:** 확정+7일·canAppeal을 표시하고 기한 경과·이미 소명·소명 거절·번복 상태를 구분해 막는다.
- **AC-07 판정:** APPEALED 거절은 사유와 함께 CONFIRMED로 돌아가며 재소명 불가다. 확정 취소는 OVERTURNED와 이력을 남긴다.
- **AC-08 소속·증빙:** 소명/판정에서 path 모임과 행을 맞추고 자료 다운로드에서 권한과 행의 파일 연결을 검사한다.
- **AC-09 출석 정정:** 회원 번복의 정정 체크인은 개최·참가·환불/중복 조건을 재검사한다. 게스트와 자격 없는 회원에게 무조건 생성하지 않는다.
- **AC-10 제재·플랫폼 경계:** APPEALED는 횟수에 남고 OVERTURNED는 빠진다. 기본 설정의 플랫폼 사건·운영자 번복·통합 접수 제한을 지킨다.
- **AC-11 환불 자격:** 개최·APPROVED 신청·ATTENDING 회원·일행 전체 미체크인을 검사하며 노쇼 확정 행 존재와 혼동하지 않는다.
- **AC-12 금액 상한:** 최초·추가 지갑 결제의 남은 합을 상한으로 쓰고 같은 원결제별 잔여 유료/무료 비율로 배정한다.
- **AC-13 돈과 정산:** 각 배정의 지갑·결제 누계·정산 금액을 일치시키며 저장 때 다시 잠가 남은 금액을 확인한다.
- **AC-14 0원과 개최권:** 0원도 자격·권한·중복을 검사하고 기록·알림을 만든다. 지갑 변동 없음과 선택 개최권 해제를 구분한다.
- **AC-15 재전송:** 노쇼 판정의 선택 키와 환불의 필수 키를 구분하고 기록 재생에서도 현재 조회 권한을 검사한다.
- **AC-16 폼 실패:** 조회 실패를 0원 정보로 대체하지 않고, 제출 실패 시 소명 입력을 유지하며 업로드 중 중복 제출을 막는다.
- **AC-17 알림·기록:** 노쇼 알림은 참석자 목록, 양수·0원 조정 알림은 본인 기록으로 연결하고 공개 자료만 제공한다.
- **AC-18 검증 범위:** 소스 대조와 시험 단언 존재를 실제 기기·동시성·지갑·알림 실행 통과로 확대하지 않는다.

검증 근거: NoShowRefundPendingRecheckCommitTest의 잠금 대기 중 환불 대기로 바뀐 회원·게스트가 단건에서 거절되고 일괄에서 제외되는 단언을 읽었다. attendee_no_show_appeal_entry_test.dart의 본인·게스트가 같은 직접 소명 시트를 통해 제출하는 단언도 읽었다. 이번에는 제품 시험을 실행하지 않았다.
