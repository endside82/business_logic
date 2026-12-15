# F17-05. 정기모임 회차 생성·반복·대체·취소 PRD

<!-- release-document: reference -->
2026-11-22 서버·앱 소스 대조 문서다. 새 실행·브라우저·실기기 검수 결과가 아니다. 실행 순서는 [앞으로 할 일](../../../../docs/plan/NEXT_WORK.md)을 따른다.

## 현재 범위와 구조

각 회차는 독립 이벤트이며 정기모임 연결 행이 순번·원본/대체 관계와 생성·출석 확정 상태를 보유한다. 생성 이벤트는 REGULAR_MEETING, PUBLIC, Asia/Seoul을 사용하고 모임의 호스트·카테고리·장소·썸네일·환불 정책을 물려받는다. 모임이 DRAFT이면 회차도 DRAFT, OPEN이면 새 회차도 OPEN이다.

FIXED는 본체 단위 등록·결제이며 회차 가격은 0이고 단독 신청 차단 컨텍스트를 반환한다. VARIABLE은 본체 가격·정원이 0이며 회차에서 정원·가격을 정한다. 회차의 일반 이벤트 상세 연결과 공개 이력은 [정기모임 상세](F17-02_regular-meeting-detail_prd.md#회차-활동과-진행-경험으로-판단하기)를 따른다.

## 현재 서버 계약

| 요청 | 입력·키 | 결과 |
|---|---|---|
| POST /api/v1/regular-meetings/{id}/events | RegularMeetingSessionAddParam, Idempotency-Key 필수 | 201 EventVo |
| POST /api/v1/regular-meetings/{id}/events/generate | RegularMeetingSessionGenerateParam, Idempotency-Key 필수 | 201 List<Long> |
| POST /api/v1/regular-meetings/{id}/events/{eventId}/replace | RegularMeetingSessionReplaceParam, Idempotency-Key 필수 | 200 EventVo |
| DELETE /api/v1/regular-meetings/{id}/events/{eventId} | 모임·회차 ID, 키 없음 | 204 |
| GET /api/v1/regular-meetings/{id}/events | includeHistory 기본 false | List<RegularMeetingEventVo> |

`addSessionsBulk`는 반복 생성에서 쓰는 서비스 내부 함수다. 현재 회원 Controller에는 임의 목록을 받는 `/events/bulk`가 없다. 내부 함수의 존재를 회원 API 지원으로 설명하지 않는다. 앱에도 임의 목록 bulk 입구가 없다.

단건·대체 입력은 title, description, startTime, endTime, baseCapacity, price, refundPolicyCode, refundDeadlineHours다. 반복은 시작/종료 대신 firstStartTime/firstEndTime, cadence, count를 받는다. 금액은 서버 BigDecimal, 앱 double?이며 원화 입력은 정수로 검증한다. 앱의 대체 요청은 전용 ReplaceParam을 사용한다.

제목은 공백 아닌 최대 200자, 시작은 현재 이후, 종료는 시작보다 뒤여야 한다. 정원 override를 보냈다면 1 이상이어야 한다. FIXED는 override 자체를 거절하고 본체 정원을 사용한다. VARIABLE은 본체 정원이 0이므로 양수 회차 정원을 제공해야 한다. 생성·대체는 현재 모임 호스트, DRAFT/OPEN 상태, 호스팅 제재 없음이 필요하다.

## 반복 생성의 현재 범위

count는 1~26, cadence는 DAILY/WEEKLY/BIWEEKLY/MONTHLY다. 첫 시작에 일·주·2주·월 간격을 더하고, 종료는 첫 회차의 시작~종료 길이를 그대로 더해 계산한다. 각 회차는 같은 제목·설명·정원·가격·결제 기한·환불 템플릿을 사용한다. 전체를 한 트랜잭션의 일괄 생성으로 수행한다.

개인 반복·클럽 반복 기능의 별도 시작일/요일 규칙을 이 정기모임 API에 섞지 않는다. 현재 서비스는 회차별 시작·종료 순서를 검사하지만 서로 다른 회차 사이의 시간 겹침을 검사하지 않는다.

## 총 회차와 순번 한도

취소되지 않은 연결 회차 수에 새로 추가할 수를 더해 검사한다. FIXED는 totalSessionCount, VARIABLE은 200회가 한도다. 한 번의 반복 생성 26회와 모임 전체 200회는 서로 다른 제한이다. 취소 이력은 활성 수에서 제외하고, 초안의 총 회차를 이미 살아 있는 회차 수 아래로 줄이지 못한다.

단건·반복은 다음 순번을 배정한다. 취소 원본의 대체는 같은 순번을 사용하며 같은 순번에 다른 활성 회차가 있으면 EVENT_ALREADY_IN_MEETING으로 거절한다. 새 연결 행은 REPLACEMENT와 replacedEventId를 보관한다.

## 가격과 유료 회차

FIXED 회차 가격은 요청값과 관계없이 0이다. VARIABLE은 음수를 거절하고 100원 미만 자릿수를 버린다. 1~99원은 0원이 되어 선결제·환불 템플릿 행을 만들지 않는다.

양수 회차는 현재 공개된 결제 기능으로 암묵적 정책과 수납 계좌를 결정하고 선결제를 구성한다. 요청의 refundDeadlineHours는 현재 구현에서 결제 기한 정규화로 전달되며 paymentWindowHours에도 저장한다. 지정한 refundPolicyCode 또는 기본 템플릿을 회차 가격에 적용한다. 특정 날짜의 CASH-only 설정을 영구 계약으로 쓰지 않는다.

일반 이벤트의 신청·결제·취소·환불 처리를 사용하는 VARIABLE과, 본체 등록을 유지하는 FIXED를 구분한다. 회차 하나 취소를 모임 본체 취소나 전체 회원 등록 취소로 설명하지 않는다. 상세 금전 규칙은 [납부](F17-07_regular-meeting-payment_prd.md)와 [환불](F17-08_regular-meeting-refund_prd.md)을 함께 본다.

## 취소·대체와 남은 회차의 소유권

회차 취소는 모임 소속을 확인하고 회차를 잠근 뒤 실제 회차 호스트인지 재검사한다. 모임 호스트라는 이유만으로 다른 호스트가 맡은 회차를 취소할 수 없다. 모임은 DRAFT/OPEN이어야 하며 일반 회차 취소 경로로 위임한다.

FIXED 회차의 출석 확정이 끝났으면 회차 호스트도 그 회차를 취소할 수 없다(2026-12-12 사용자 결정 2). 확정한 회차는 이미 열린 회차이고, 취소하면 회원이 노쇼 기록과 누적을 안은 채 돈만 돌려받는 어긋난 상태가 되기 때문이다. 서버는 권한과 모임 상태를 확인한 뒤 확정 여부를 보고 REGULAR_MEETING_SESSION_ATTENDANCE_FINALIZED로 거절한다. 권한이 없는 사람은 확정 여부를 보기 전에 거절되므로 남은 회차의 확정 상태가 드러나지 않는다. 거절은 참가자 환불·알림이 움직이기 전에 일어나며, 확정과 취소가 동시에 들어와도 둘 중 하나만 이긴다. 확정을 잘못했다면 운영자 출석 정정으로 바로잡는다. 운영자가 확정을 되돌린 회차에는 다시 보통의 취소 규칙이 걸린다. DRAFT인데 출석 확정 표지가 붙은 비정상 옛 회차도 취소를 준비하기 전에 거절한다. VARIABLE에는 출석 확정이 없어 바뀌는 것이 없다. 코스 전체 강제 취소에서 확정 회차를 다루는 방법은 [취소와 강제 취소](F17-04_regular-meeting-lifecycle_prd.md#취소와-강제-취소)를 따른다.

대체는 모임 호스트가 취소된 원본에 대해 수행한다. 같은 순번의 활성 회차가 없어야 하고 전체 한도·입력 검사를 다시 통과해야 한다. 대체 전/후 도메인 사건을 발행하며 원본 회차의 ATTENDING/WAITING 이용자에게 대체 안내를 요청한다. 이 호출만으로 출석·결제 전체 이관이나 알림 수신 완료를 보장한다고 쓰지 않는다.

모집 중 단건/반복 회차 추가는 주최자를 제외한 관련 참가자에게 추가 알림을 요청한다. 기존 문서의 ‘추가 알림 미배선’은 현재 코드와 다르다. 생성 응답 EventVo에는 regularMeetingId/Title/Type, sequenceNo, directApplyBlocked를 채운다.

## 앱 입구·재시도·복귀

호스트 상세의 일정 추가 화면에서 단건 또는 반복 생성을 선택한다. 취소 회차의 관리 메뉴는 같은 순번의 활성 회차가 없을 때 대체 입구를 제공한다. 대체 화면은 includeHistory=true로 원본을 읽고 이미 대체됐거나 원본이 활성 상태이면 작성을 막는다. 제목·정원·가격과 아직 미래인 시각을 미리 채우며 전용 대체 Param으로 제출한다.

회차 카드는 일반 이벤트 상세로 이동한다. 실제 회차 호스트에게 취소/출석 확정 입구를, 모임 호스트에게 대체 입구를 제공한다. 따라서 ‘대체 UI 없음’, ‘회차 카드 읽기 전용’, ‘대체가 AddParam 재사용’은 현재 미구현 항목에서 제외한다.

회차 상세의 호스트 취소 버튼은 서버가 회차 상세에 싣는 ‘이 회차 취소 가능’ 표지로 열고 닫는다. 서버는 실제 회차 호스트, 모임 DRAFT/OPEN, 회차 DRAFT/OPEN, 출석 확정 아님을 함께 판정한다. 모임 상세의 회차 관리 메뉴는 기존 조건에 ‘출석 확정 아님’을 더해 연다. 출석 확정 회차의 취소 거절을 받으면 두 화면을 다시 읽고 출석 결과가 잘못됐다면 운영팀에 정정을 요청하라고 안내한다. 이 안내는 이 거절에만 보인다.

같은 화면의 동일 대상·본문 재시도는 untimed 키 보관함에서 같은 키를 사용한다. 성공하면 키를 정리하고 원래 상세로 돌아간다. 실패는 입력과 키를 유지하고 오류를 보여 준다. 성공 또는 저장됐을 가능성이 있는 오류는 회차/모임/이벤트 목록을 다시 읽는다. 화면 키는 메모리 보관이며 본체 생성의 계정별 영속 초안과 동일한 복원 보장이 아니다. 본문을 바꾸면 새 키가 되므로 결과 미확정 상태에서 새 내용으로 무조건 다시 생성하는 것으로 안내하지 않는다.

## 회차 댓글

전체 등록형은 정기모임 상세에서 현재 등록 회원에게 ‘회차 댓글’을 보여 준다. 회차 선택형은 일정 상세에서 그 회차에 참가가 확정된 사람에게만 보여 준다. 결제가 필요한 경우 결제를 완료해야 한다. 실제 회차 호스트는 두 유형 모두에서 읽고 쓸 수 있다. 모임 대표가 달라졌더라도 해당 회차를 맡지 않았고 회원도 아니면 열 수 없다. 모임 또는 회차 종료 뒤에는 읽기만 가능하다. 회원이 탈퇴하거나 일정·모임이 취소되면 닫는다.

정기모임 번호와 회차 이벤트 번호를 함께 확인한다. 같은 순번으로 대체해도 원래 회차의 댓글과 알림을 넘기지 않는다. 원댓글은 등록 순으로 한 번에 50개씩 읽는다. 답글은 한 단계이고 처음 세 개 이후는 펼쳐 본다. 댓글은 공백만으로 작성할 수 없으며 UTF-16 기준 1,000자까지다. 멘션과 좋아요는 제공하지 않는다.

작성자는 자신의 글을 수정하거나 삭제한다. 지운 원댓글에 보이는 답글이 남으면 자리만 표시한다. 회차 호스트는 사유와 함께 타인 댓글을 숨기고 다시 표시할 수 있다. 두 조치는 이력에 남는다. 숨긴 부모와 답글은 회원에게 보이지 않는다. 작성자 삭제는 호스트가 되돌릴 수 없다.

댓글별 신고에는 `REGULAR_MEETING_SESSION_COMMENT`와 회차 이벤트 번호를 쓴다. 클럽 내부 신고는 해당 회차의 호스트가 담당한다. 호스트가 신고 대상이거나 클럽이 없거나 플랫폼 범위로 접수하면 운영팀이 처리한다. 새 댓글은 회차 호스트에게, 답글은 원댓글 작성자와 호스트에게 알린다. 본인과 중복·차단 상대는 제외한다. 발송 전 회원과 댓글 상태를 다시 확인한다. 미리 보기에 본문은 넣지 않는다. 알림을 누르면 원래 회차에서 해당 댓글을 찾는다.

## 코드 위치

서버: RegularMeetingController, RegularMeetingSessionCommandService, RegularMeetingEventFactory, RegularMeetingSessionEventAdapter, RegularMeetingCourseRules, RegularMeetingAccessService, SessionCadence 및 SessionAdd/Generate/ReplaceParam. 앱: regular_meeting_session_add_screen.dart, regular_meeting_detail_screen.dart, regular_meeting_detail_provider.dart, regular_meeting_api.dart, 전용 회차 Param 모델, idempotency_key_holder.dart.

<!-- source-references:start -->
서버 창구: `RegularMeetingController#addSession`, `RegularMeetingController#generateSessions`, `RegularMeetingController#cancelSession`, `RegularMeetingController#replaceSession`, `RegularMeetingController#sessions`. 함수·주소 대조는 `verification/source_reference_targets.json` 이 한다.
<!-- source-references:end -->

## 현재 제한과 확인 범위

| 분류 | 현재 경계 | 문서 처리 |
|---|---|---|
| Gap | 회차 간 시간 겹침을 검사하지 않는다. | 개별 시간 검사와 중복 일정 방지를 구분한다. |
| Gap | 앱은 1~99원 입력을 허용하지만 서버는 0원으로 저장한다. | 유료로 오인할 수 있는 실제 경계로 남긴다. |
| Risk | 회차 작성의 요청키는 화면 메모리이며 본문 변경 시 새 키다. | 화면 재진입·본문 변경까지 중복 생성 방지가 보장된다고 확대하지 않는다. |
| Risk | 모임 상세의 회차 메뉴는 복제 조회 지연으로 출석 확정 직후 잠깐 남을 수 있고, 옛 앱은 회차 취소 가능 표지를 모른다. | 이때 버튼을 눌러도 서버가 출석 확정 거절로 막고 돈은 움직이지 않는다고 설명한다. 새 거절 문구는 새 앱부터 보인다. |
| 미검증 | 동시 추가/대체·응답 유실·실제 취소 환불·알림 수신을 실행하지 않았다. | 소스 연결과 완료 실행을 구분한다. |

## 수용 기준과 검증 근거

- **AC-01 공개 명령:** 단건·반복·대체·취소의 실제 REST와 키·응답을 사용하고 내부 bulk를 공개 API로 쓰지 않는다.
- **AC-02 타입별 정원과 금액:** FIXED override 거절·가격 0, VARIABLE 양수 정원·100원 절삭을 적용한다.
- **AC-03 반복 생성:** 네 cadence·1~26회와 첫 회차 길이 유지, 개별 미래 시각 검사를 설명한다.
- **AC-04 전체 한도:** 취소 제외 활성 수를 FIXED 총 회차 또는 VARIABLE 200회 한도와 비교한다.
- **AC-05 같은 순번 대체:** 취소 원본·활성 대체 없음·원본 참조와 같은 순번을 유지한다.
- **AC-06 회차 소유권:** 모임 소속 확인 후 실제 회차 호스트의 취소 권한을 재검사한다.
- **AC-07 유료 정책:** 현재 공개 결제 기능·계좌 연결·결제 기한·환불 템플릿을 사용하고 소액 0원 처리를 구분한다.
- **AC-08 화면 연결:** 상세 탭 이동·관리 메뉴·전용 대체 모델·원본 상태 재확인을 실제 앱 기준으로 설명한다.
- **AC-09 요청과 갱신:** 동일 화면 본문 키 유지·실패 입력 보존·관련 조회 갱신과 영속 복원 한계를 나눈다.
- **AC-10 알림 범위:** OPEN 추가 및 대체 알림 요청 연결과 실제 전송/수신 완료를 구분한다.
- **AC-11 확정 회차 취소 거절:** 출석 확정이 끝난 FIXED 회차를 회차 호스트가 취소하면 출석 확정 거절을 받고 회차·노쇼 누적·환불·알림이 그대로이며, 두 앱 입구는 그 회차에 취소 입구를 보이지 않는다. 운영자가 확정을 되돌린 뒤에는 보통의 취소 규칙이 걸린다.
- **AC-12 회차 댓글** 현재 회원과 실제 회차 호스트의 작성·수정·삭제·신고·숨김·복원, 알림 이동을 확인한다. 서로 다른 회차를 섞지 않고 종료·탈퇴·취소 뒤의 제한을 지킨다.

현재 근거는 서버·앱 소스다. 출석 확정 회차의 취소 거절은 2026-12-12 사용자 결정 2와 그 계획서를 따른다. 새 제품 시험·브라우저·실기기 통과 기록은 없다.
