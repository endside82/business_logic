# 기능 PRD 문서 대조 현황

<!-- release-document: reference -->
> 2026-11-22 현재 기능 정본과 문서 목록을 대조했다. 문서 대조·등록 항목 수와 제품 시험·외부 환경·출시 승인은 다르다. 실행 순서는 [앞으로 할 일](../../docs/plan/NEXT_WORK.md)을 따른다.

## 현재 범위와 판정

21개 도메인의 등록 기능 PRD 175개를 2026-11-22 실제 소스와 대조했다. 각 기능의 정본은 현재 소스·상태·권한·실패·복귀·제약을 설명한다. 이 첫 대조 결과가 전체 business_logic 최신화 완료, 모든 제품 시험 통과 또는 출시 승인을 뜻하지 않는다. 소스 추가 변경과 전체 파생 문서의 최종 감사는 따로 남는다.

## 정본과 참고 문서의 관계

| 구분 | 현재 기준 |
|---|---|
| 기능 정본 | 175개 기능 PRD. 해당 기능의 상태·권한·계약·제약·수용 기준을 우선 |
| 별도 units 참고 | 117개 기능. backend/frontend/scenarios/diagrams는 정본의 현재 내용에 맞춰 사용 |
| 별도 units 없는 기능 | 58개. 실제 서버·앱·관리자 소비 경로와 기능 PRD를 직접 대조. 숫자를 맞추려 새 units를 만들지 않음 |
| 제품·도메인·정책·온보딩·HTML | 기능 정본을 종합한 문서. 다른 형식으로 복제한 사실을 별도 실행 증거로 합산하지 않음 |
| 날짜별 감사·과거 시험 | 당시 기록을 보존. 현재 미구현 목록·이번 통과 결과로 자동 재사용하지 않음 |

‘Golden sample’, ‘실사 기반 전환본’, ‘source-first’, ‘코드 완료’ 등의 이전 분류는 작성 계보와 당시 상태를 섞어 표현한 값이다. 현재 문서 대조와 제품 공개·실행 판단을 그 한 칸으로 대신하지 않는다. 제한은 기능 정본을 따른다.

## 현재 정정한 주요 경계

- 이벤트 신청·실제 참석·납부·정산·반환은 별도 기록이다. 선입금 만료·은행 신고·확인·반환 경로의 과거 미구현 설명을 현재 정본보다 우선하지 않는다.
- 이동 조율은 지원·운행·현재 배정·물리 좌석·이동 의사·조정 요청을 구분한다. 조율 종료와 모임 참가 취소는 다르며 운행 취소 후 자동 자차 복귀로 설명하지 않는다.
- 권한은 현재 관계·유효한 위임·상태·공개 관문으로 검사한다. 관리자·소유자라는 이름만으로 모든 행동을 열지 않는다.
- 분쟁 접수·결정·보상·수습·종결, 개인정보 동의·열람·삭제 예약·물리 제거를 분리한다.
- 알림 의도·알림함·공급자 수락·기기 수신과 문서 집계·제품 실행 증거를 각각 구분한다.

[상태 정책](03_policy_prds/state_policy_prd.md), [권한 정책](03_policy_prds/permission_policy_prd.md), [결제·환불·정산 정책](03_policy_prds/payment_settlement_policy_prd.md), [개인정보·안전 정책](03_policy_prds/privacy_safety_policy_prd.md), [알림 정책](03_policy_prds/notification_policy_prd.md)이 현재 공통 기준이다.

## 기능별 정본과 대조 근거

소스 주소가 있다는 것만으로 내용·실행 검증을 완료했다고 판단하지 않는다.

| 기능 정본 | 별도 units |
|---|---|
| [F01-01 이메일 회원가입 & 로그인](02_feature_prds/01_auth_onboarding/F01-01_email-signup-login_prd.md) | 있음 |
| [F01-02 소셜 로그인](02_feature_prds/01_auth_onboarding/F01-02_social-login_prd.md) | 있음 |
| [F01-03 이메일 인증](02_feature_prds/01_auth_onboarding/F01-03_email-verification_prd.md) | 있음 |
| [F01-04 비밀번호 재설정](02_feature_prds/01_auth_onboarding/F01-04_password-reset_prd.md) | 있음 |
| [F01-05 토큰 갱신 & 로그아웃](02_feature_prds/01_auth_onboarding/F01-05_token-refresh-logout_prd.md) | 있음 |
| [F01-06 온보딩](02_feature_prds/01_auth_onboarding/F01-06_onboarding_prd.md) | 있음 |
| [F01-07 관심사 태그 관리](02_feature_prds/01_auth_onboarding/F01-07_preference-tags_prd.md) | 있음 |
| [F01-08 소셜 계정 연결 해제](02_feature_prds/01_auth_onboarding/F01-08_social-unlink_prd.md) | 있음 |
| [F02-01 홈 피드 메인 조회](02_feature_prds/02_home_feed/F02-01_home-feed-main_prd.md) | 있음 |
| [F02-02 홈 피드 새로고침](02_feature_prds/02_home_feed/F02-02_home-feed-refresh_prd.md) | 있음 |
| [F02-03 섹션 카드 진입](02_feature_prds/02_home_feed/F02-03_section-card-entry_prd.md) | 있음 |
| [F02-04 추천 이벤트 더보기·필터·무한스크롤](02_feature_prds/02_home_feed/F02-04_recommend-events-more_prd.md) | 있음 |
| [F02-05 검색·알림 진입점](02_feature_prds/02_home_feed/F02-05_search-notification-entry_prd.md) | 있음 |
| [F03-01 이벤트 발견과 탐색](02_feature_prds/03_event/F03-01_event-discovery_prd.md) | 있음 |
| [F03-02 이벤트 상세 조회](02_feature_prds/03_event/F03-02_event-detail_prd.md) | 있음 |
| [F03-03 이벤트 생성과 다음 일정·반복 일정](02_feature_prds/03_event/F03-03_event-creation_prd.md) | 있음 |
| [F03-04 이벤트 수정·공개·종료·취소](02_feature_prds/03_event/F03-04_event-lifecycle_prd.md) | 있음 |
| [F03-05 이벤트 신청·참석·본인 취소](02_feature_prds/03_event/F03-05_event-attendance_prd.md) | 있음 |
| [F03-06 신청서 승인·거절과 일괄 처리](02_feature_prds/03_event/F03-06_application-review_prd.md) | 있음 |
| [F03-07 정원 설정·대기열·모집 관리](02_feature_prds/03_event/F03-07_capacity-and-waitlist_prd.md) | 있음 |
| [F03-08 QR·코드·직접 체크인](02_feature_prds/03_event/F03-08_qr-checkin_prd.md) | 있음 |
| [F03-09 이벤트 사진첩](02_feature_prds/03_event/F03-09_event-photos_prd.md) | 있음 |
| [F03-10 이벤트와 플랜 연결](02_feature_prds/03_event/F03-10_event-plan-link_prd.md) | 있음 |
| [F03-11 찜한 이벤트](02_feature_prds/03_event/F03-11_wishlist_prd.md) | 있음 |
| [F03-12 내 이벤트와 참석 변경 기록](02_feature_prds/03_event/F03-12_my-events_prd.md) | 있음 |
| [F03-13 이벤트 참가비 선입금·은행 확인·환불 기록](02_feature_prds/03_event/F03-13_event-prepayment_prd.md) | 없음 |
| [F03-14 이동수단 공통 설정](02_feature_prds/03_event/F03-14_event-transport-mode_prd.md) | 없음 |
| [F03-15 카풀 지원·개별 이동](02_feature_prds/03_event/F03-15_event-carpool_prd.md) | 없음 |
| [F03-16 대절 버스와 자리 배정](02_feature_prds/03_event/F03-16_event-bus-charter_prd.md) | 없음 |
| [F03-17 차량 좌석 배치도 운영](02_feature_prds/03_event/F03-17_vehicle-layout-catalog_prd.md) | 없음 |
| [F03-18 이벤트 구성 통계](02_feature_prds/03_event/F03-18_event-demographics_prd.md) | 없음 |
| [F03-19 일정 변경 제안·참가자 합의 (RS-002)](02_feature_prds/03_event/F03-19_event-reschedule-consent_prd.md) | 없음 |
| [F03-20 이벤트 노쇼 관리](02_feature_prds/03_event/F03-20_event-no-show_prd.md) | 없음 |
| [F04-01 클럽 발견 & 탐색](02_feature_prds/04_club/F04-01_club-discovery_prd.md) | 있음 |
| [F04-02 클럽 상세와 가입·탈퇴](02_feature_prds/04_club/F04-02_club-detail-join_prd.md) | 있음 |
| [F04-03 클럽 생성·수정·폐쇄와 소유권 이전](02_feature_prds/04_club/F04-03_club-crud-transfer_prd.md) | 있음 |
| [F04-04 회원 목록·역할·권한 위임과 강퇴](02_feature_prds/04_club/F04-04_member-management_prd.md) | 있음 |
| [F04-05 가입 신청 처리·초대 발송과 받은 초대](02_feature_prds/04_club/F04-05_waitlist-invitation_prd.md) | 있음 |
| [F04-06 클럽 차단·기간·해제 관리](02_feature_prds/04_club/F04-06_ban-management_prd.md) | 있음 |
| [F04-07 내 클럽 목록과 회원 활동 통계](02_feature_prds/04_club/F04-07_my-clubs-stats_prd.md) | 있음 |
| [F04-08 게시판·게시글·예약·초안과 작성 글 모아 보기](02_feature_prds/04_club/F04-08_board-post-crud_prd.md) | 있음 |
| [F04-09 게시글 댓글·답글·멘션과 대상 댓글 찾기](02_feature_prds/04_club/F04-09_post-comments_prd.md) | 있음 |
| [F04-10 공지 읽기·작성·수정과 예약 게시](02_feature_prds/04_club/F04-10_announcements_prd.md) | 있음 |
| [F04-11 클럽 사진첩·등록 복구·공개 범위·댓글](02_feature_prds/04_club/F04-11_photo-album_prd.md) | 있음 |
| [F04-12 클럽 모임·캘린더·통계·반복 초안](02_feature_prds/04_club/F04-12_club-events-calendar_prd.md) | 있음 |
| [F04-13 클럽 기금 잔액·월별 기부 차트·거래 내역](02_feature_prds/04_club/F04-13_fund-overview_prd.md) | 있음 |
| [F04-14 클럽 기부·내역·취소·폐쇄 반환](02_feature_prds/04_club/F04-14_donation_prd.md) | 있음 |
| [F04-15 클럽 기금 출금 신청·예약·지급 상태](02_feature_prds/04_club/F04-15_fund-withdrawal_prd.md) | 있음 |
| [F04-16 클럽 운영 구독·갱신·해지·정지·환불](02_feature_prds/04_club/F04-16_subscription_prd.md) | 있음 |
| [F04-17 구성인원 인구통계](02_feature_prds/04_club/F04-17_club-demographics_prd.md) | 없음 |
| [F04-18 클럽 회원 신뢰도 점수와 공개 범위](02_feature_prds/04_club/F04-18_club-reputation_prd.md) | 없음 |
| [F05-01 키워드 검색](02_feature_prds/05_search/F05-01_keyword-search_prd.md) | 있음 |
| [F05-02 자동완성 서제스트](02_feature_prds/05_search/F05-02_autocomplete-suggest_prd.md) | 있음 |
| [F05-03 검색 필터 적용](02_feature_prds/05_search/F05-03_search-filter_prd.md) | 있음 |
| [F05-04 최근 검색어](02_feature_prds/05_search/F05-04_search-history_prd.md) | 있음 |
| [F05-05 저장된 검색](02_feature_prds/05_search/F05-05_saved-search_prd.md) | 있음 |
| [F06-01 지갑 메인 조회](02_feature_prds/06_payment/F06-01_wallet-main_prd.md) | 있음 |
| [F06-02 포인트 충전](02_feature_prds/06_payment/F06-02_point-charge_prd.md) | 있음 |
| [F06-03 거래 내역 조회·필터·내보내기](02_feature_prds/06_payment/F06-03_transaction-history_prd.md) | 있음 |
| [F06-04 결제 수단 관리](02_feature_prds/06_payment/F06-04_payment-method_prd.md) | 있음 |
| [F06-05 자동 충전 설정](02_feature_prds/06_payment/F06-05_auto-charge_prd.md) | 있음 |
| [F06-06 포인트 결제·환불](02_feature_prds/06_payment/F06-06_point-pay-refund_prd.md) | 있음 |
| [F06-07 호스팅 티켓 구매](02_feature_prds/06_payment/F06-07_hosting-ticket_prd.md) | 있음 |
| [F06-08 개인 구독 관리](02_feature_prds/06_payment/F06-08_personal-subscription_prd.md) | 있음 |
| [F06-09 수익 대시보드 조회](02_feature_prds/06_payment/F06-09_earnings-dashboard_prd.md) | 있음 |
| [F06-10 정산 조회·요약·이의 제기](02_feature_prds/06_payment/F06-10_settlement-appeal_prd.md) | 있음 |
| [F07-01 정산 초안·첫 비용 저장·복사·계산 결과 가져오기](02_feature_prds/07_meeting_settlement/F07-01_create-settlement_prd.md) | 있음 |
| [F07-02 정산 항목·배분 편집·영수증·최근 항목](02_feature_prds/07_meeting_settlement/F07-02_settlement-items_prd.md) | 있음 |
| [F07-03 금액 검토·정산 요청·취소와 반환](02_feature_prds/07_meeting_settlement/F07-03_activate-cancel_prd.md) | 있음 |
| [F07-04 정산 현황·금액 요약·영수증 열람](02_feature_prds/07_meeting_settlement/F07-04_status-summary-receipt_prd.md) | 있음 |
| [F07-05 항목별 분담·송금 납부·송금 신고·포인트 반환](02_feature_prds/07_meeting_settlement/F07-05_pay-share_prd.md) | 있음 |
| [F07-06 수취 확인·일괄 확인·만료·재요청·손실 정리](02_feature_prds/07_meeting_settlement/F07-06_host-confirm-transfers_prd.md) | 있음 |
| [F07-07 다시 알림·마감 연장·알림 기록](02_feature_prds/07_meeting_settlement/F07-07_remind-extend_prd.md) | 있음 |
| [F07-08 정산 이의제기·처리·변경 기록](02_feature_prds/07_meeting_settlement/F07-08_appeal-audit_prd.md) | 있음 |
| [F07-09 출시 제한 중인 정산 선입금·환불 규정](02_feature_prds/07_meeting_settlement/F07-09_prepayment-refund_prd.md) | 있음 |
| [F07-10 정산 계좌·내 정산·호스트 평판](02_feature_prds/07_meeting_settlement/F07-10_account-history-reputation_prd.md) | 있음 |
| [F08-01 내 플랜 목록과 새 플랜 생성](02_feature_prds/08_plan_market/F08-01_my-plan-list_prd.md) | 있음 |
| [F08-02 플랜 상세·미리보기와 관리 행동](02_feature_prds/08_plan_market/F08-02_plan-detail_prd.md) | 있음 |
| [F08-03 플랜 블록 편집·저장·복구](02_feature_prds/08_plan_market/F08-03_block-editor_prd.md) | 있음 |
| [F08-04 블록 순서와 계층 변경](02_feature_prds/08_plan_market/F08-04_block-reorder_prd.md) | 있음 |
| [F08-05 플랜 공개와 예약 공개](02_feature_prds/08_plan_market/F08-05_plan-publish_prd.md) | 있음 |
| [F08-06 내 상품 등록·심사·판매 관리](02_feature_prds/08_plan_market/F08-06_market-item-management_prd.md) | 있음 |
| [F08-07 크리에이터 프로필·판매 현황](02_feature_prds/08_plan_market/F08-07_creator-profile-stats_prd.md) | 있음 |
| [F08-08 마켓 메인 탐색](02_feature_prds/08_plan_market/F08-08_market-main-browse_prd.md) | 있음 |
| [F08-09 마켓 키워드 검색](02_feature_prds/08_plan_market/F08-09_market-search_prd.md) | 있음 |
| [F08-10 마켓 상품 상세·구매 입구](02_feature_prds/08_plan_market/F08-10_market-item-detail_prd.md) | 있음 |
| [F08-11 상품·번들·플랜 구매](02_feature_prds/08_plan_market/F08-11_purchase_prd.md) | 있음 |
| [F08-12 내 보관함](02_feature_prds/08_plan_market/F08-12_my-collection_prd.md) | 있음 |
| [F08-13 구매 플랜으로 모임 만들기·후기 작성](02_feature_prds/08_plan_market/F08-13_plan-event-and-review_prd.md) | 있음 |
| [F08-14 마켓 구매 환불·부분 환불·분쟁](02_feature_prds/08_plan_market/F08-14_purchase-refund_prd.md) | 없음 |
| [F08-15 크리에이터 매출 귀속·정산](02_feature_prds/08_plan_market/F08-15_creator-earning-coverage_prd.md) | 없음 |
| [F09-01 본인 인증과 증빙 검토](02_feature_prds/09_private_date/F09-01_verification_prd.md) | 있음 |
| [F09-02 데이트 프로필 생성·편집과 사진 관리](02_feature_prds/09_private_date/F09-02_profile_prd.md) | 있음 |
| [F09-03 후보 탐색과 좋아요·넘김](02_feature_prds/09_private_date/F09-03_candidate_swipe_prd.md) | 있음 |
| [F09-04 매칭 목록과 대화 연결](02_feature_prds/09_private_date/F09-04_match_list_prd.md) | 있음 |
| [F09-05 데이트 채팅과 전송 복구](02_feature_prds/09_private_date/F09-05_chat_prd.md) | 있음 |
| [F09-06 만남 제안·상태 변경·본인 피드백](02_feature_prds/09_private_date/F09-06_meeting_proposal_prd.md) | 있음 |
| [F09-07 데이트 차단과 안전 신고](02_feature_prds/09_private_date/F09-07_block_prd.md) | 있음 |
| [F09-08 내 데이트 프로필 방문 기록](02_feature_prds/09_private_date/F09-08_profile_views_prd.md) | 있음 |
| [F10-01 월간·일간 통합 달력](02_feature_prds/10_calendar/F10-01_unified-calendar-view_prd.md) | 있음 |
| [F10-02 달력 항목과 상세 연결](02_feature_prds/10_calendar/F10-02_calendar-item-routing_prd.md) | 있음 |
| [F10-03 본인 가능 시간 등록·수정·삭제](02_feature_prds/10_calendar/F10-03_single-availability-crud_prd.md) | 있음 |
| [F10-04 반복 가능 시간 규칙 관리](02_feature_prds/10_calendar/F10-04_recurring-availability-rule_prd.md) | 있음 |
| [F10-05 타 사용자 가능 시간 공개 기능 폐기와 비공개 경계](02_feature_prds/10_calendar/F10-05_other-user-availability_prd.md) | 있음 |
| [F11-01 이벤트 후기 작성과 선택형 피드백](02_feature_prds/11_review_report/F11-01_event-review-write_prd.md) | 있음 |
| [F11-02 이벤트 후기와 사용자가 받은 후기 조회](02_feature_prds/11_review_report/F11-02_review-list_prd.md) | 있음 |
| [F11-03 후기 수정과 삭제](02_feature_prds/11_review_report/F11-03_review-edit-delete_prd.md) | 있음 |
| [F11-04 신고 접수·관할 결정·본인 처리 내역](02_feature_prds/11_review_report/F11-04_report_prd.md) | 있음 |
| [F11-05 신뢰점수 계산과 본인 변동 이력](02_feature_prds/11_review_report/F11-05_trust-score_prd.md) | 있음 |
| [F11-06 본인 취향 프로필과 선언 선호 관리](02_feature_prds/11_review_report/F11-06_taste-profile_prd.md) | 있음 |
| [F11-07 호스트 후기 답변과 임시 숨김](02_feature_prds/11_review_report/F11-07_review-moderation_prd.md) | 없음 |
| [F12-01 알림 목록 조회 & 읽음 관리](02_feature_prds/12_notification/F12-01_notification-list-read_prd.md) | 있음 |
| [F12-02 알림 그룹 보기 & 미읽음 배지](02_feature_prds/12_notification/F12-02_notification-grouped-badge_prd.md) | 있음 |
| [F12-03 카테고리별 알림 설정](02_feature_prds/12_notification/F12-03_category-settings_prd.md) | 있음 |
| [F12-04 방해금지 시간 설정](02_feature_prds/12_notification/F12-04_quiet-hours_prd.md) | 있음 |
| [F12-05 푸시 기기 관리](02_feature_prds/12_notification/F12-05_device-token-management_prd.md) | 있음 |
| [F12-06 알림 권한 인라인 안내 배너](02_feature_prds/12_notification/F12-06_permission-banner_prd.md) | 있음 |
| [F13-01 내·타인 프로필과 작성 글](02_feature_prds/13_profile_settings/F13-01_profile-hub_prd.md) | 있음 |
| [F13-02 프로필 수정](02_feature_prds/13_profile_settings/F13-02_profile-edit_prd.md) | 있음 |
| [F13-03 다중 주소 관리](02_feature_prds/13_profile_settings/F13-03_address-management_prd.md) | 있음 |
| [F13-04 선호 태그 관리](02_feature_prds/13_profile_settings/F13-04_preference-tags_prd.md) | 있음 |
| [F13-05 데이터 내보내기](02_feature_prds/13_profile_settings/F13-05_data-export_prd.md) | 있음 |
| [F13-06 계정 삭제 요청과 취소](02_feature_prds/13_profile_settings/F13-06_account-deletion_prd.md) | 있음 |
| [F13-07 계정 즉시 탈퇴](02_feature_prds/13_profile_settings/F13-07_account-deactivation_prd.md) | 있음 |
| [F14-01 이벤트 위치 공유와 조회](02_feature_prds/14_location_directions/F14-01_event-location-share_prd.md) | 있음 |
| [F14-02 위치 공유 중단과 이벤트 설정](02_feature_prds/14_location_directions/F14-02_location-opt-out_prd.md) | 있음 |
| [F14-03 위치 공유 만료와 연장](02_feature_prds/14_location_directions/F14-03_location-extend_prd.md) | 있음 |
| [F14-04 이벤트 위치 개인정보와 열람 기록](02_feature_prds/14_location_directions/F14-04_location-privacy-dashboard_prd.md) | 있음 |
| [F14-05 이벤트 길찾기와 참석자 거리](02_feature_prds/14_location_directions/F14-05_event-directions_prd.md) | 있음 |
| [F14-06 주소 변환과 장소 검색](02_feature_prds/14_location_directions/F14-06_reverse-geocoding_prd.md) | 있음 |
| [F15-01 내 경고 현황과 원장](02_feature_prds/15_warning/F15-01_warning-overview-ledger_prd.md) | 없음 |
| [F15-02 클럽 경고 제보와 본인 관리](02_feature_prds/15_warning/F15-02_report-submit-manage_prd.md) | 없음 |
| [F15-03 회원의 경고 이의제기](02_feature_prds/15_warning/F15-03_appeal_prd.md) | 없음 |
| [F15-04 경고 정책과 패널티 유형 설정](02_feature_prds/15_warning/F15-04_policy-penalty-types_prd.md) | 없음 |
| [F15-05 클럽 경고 제보 심사](02_feature_prds/15_warning/F15-05_report-review_prd.md) | 없음 |
| [F15-06 경고 부여와 원장 조정](02_feature_prds/15_warning/F15-06_grant-ledger-adjust_prd.md) | 없음 |
| [F15-07 경고 이의제기 처리와 재제출 허용](02_feature_prds/15_warning/F15-07_appeal-resolve_prd.md) | 없음 |
| [F15-08 클럽·플랫폼 제재와 계정 제한](02_feature_prds/15_warning/F15-08_sanction-enforcement_prd.md) | 없음 |
| [F15-09 검토 큐·대시보드·통계와 감사 로그](02_feature_prds/15_warning/F15-09_queue-dashboard-audit_prd.md) | 없음 |
| [F16-01 내 마일리지·원장·월간 영수증](02_feature_prds/16_mileage/F16-01_my-mileage-main_prd.md) | 없음 |
| [F16-02 등급·배지·랭킹·프로필 카드](02_feature_prds/16_mileage/F16-02_grade-badge-ranking_prd.md) | 없음 |
| [F16-03 시즌 조회·순위 확정·재시도](02_feature_prds/16_mileage/F16-03_season_prd.md) | 없음 |
| [F16-04 마일리지 제도 설정·변경 미리보기](02_feature_prds/16_mileage/F16-04_policy-config_prd.md) | 없음 |
| [F16-05 적립 규칙·등급·배지·차감 사유·시즌 관리](02_feature_prds/16_mileage/F16-05_policy-presets_prd.md) | 없음 |
| [F16-06 마일리지 적립·차감·정정·배지 집행](02_feature_prds/16_mileage/F16-06_grant-redeem-reverse_prd.md) | 없음 |
| [F16-07 호스트 적립 제안·승인·반려](02_feature_prds/16_mileage/F16-07_host-proposal_prd.md) | 없음 |
| [F16-08 검토 대기열·대시보드·감사 기록](02_feature_prds/16_mileage/F16-08_review-queue-dashboard_prd.md) | 없음 |
| [F17-01 정기모임 발견·운영·참여 목록](02_feature_prds/17_regular_meeting/F17-01_regular-meeting-discovery_prd.md) | 없음 |
| [F17-02 정기모임 상세·참여 상태·회차 정보](02_feature_prds/17_regular_meeting/F17-02_regular-meeting-detail_prd.md) | 없음 |
| [F17-03 정기모임 생성·기본 정보 수정](02_feature_prds/17_regular_meeting/F17-03_regular-meeting-creation_prd.md) | 없음 |
| [F17-04 정기모임 공개·종료·취소·호스트 변경](02_feature_prds/17_regular_meeting/F17-04_regular-meeting-lifecycle_prd.md) | 없음 |
| [F17-05 정기모임 회차 생성·반복·대체·취소](02_feature_prds/17_regular_meeting/F17-05_regular-meeting-sessions_prd.md) | 없음 |
| [F17-06 정기모임 등록·승인·대기·취소](02_feature_prds/17_regular_meeting/F17-06_regular-meeting-enrollment_prd.md) | 없음 |
| [F17-07 정기모임 회비 납부·입금 확인](02_feature_prds/17_regular_meeting/F17-07_regular-meeting-payment_prd.md) | 없음 |
| [F17-08 정기모임 환불·증빙·실패 복구](02_feature_prds/17_regular_meeting/F17-08_regular-meeting-refund_prd.md) | 없음 |
| [F17-09 정기모임 출석 확정·노쇼·등록 박탈](02_feature_prds/17_regular_meeting/F17-09_regular-meeting-attendance_prd.md) | 없음 |
| [F17-10 정기모임 수익 정산·보류·조회](02_feature_prds/17_regular_meeting/F17-10_regular-meeting-settlement_prd.md) | 없음 |
| [F18-01 통합 분쟁 조회·당사자 대화·종결 경계](02_feature_prds/18_dispute_resolution/F18-01_unified-dispute-case_prd.md) | 없음 |
| [F18-02 사용자 분쟁 접수·출처 연결·초안 복구](02_feature_prds/18_dispute_resolution/F18-02_dispute-create_prd.md) | 없음 |
| [F18-03 분쟁 이의 접수·공개 조건·철회](02_feature_prds/18_dispute_resolution/F18-03_dispute-appeal_prd.md) | 없음 |
| [F18-04 분쟁 증거 열람·보존·파일 정리](02_feature_prds/18_dispute_resolution/F18-04_evidence-visibility_prd.md) | 없음 |
| [F18-05 호스트 처리함·아홉 출처·업무 이동](02_feature_prds/18_dispute_resolution/F18-05_host-inbox_prd.md) | 없음 |
| [F19-01 관심인 등록·해제·한도](02_feature_prds/19_favorite/F19-01_favorite-manage_prd.md) | 없음 |
| [F19-02 관심인 캘린더·새 이벤트 알림](02_feature_prds/19_favorite/F19-02_favorite-calendar_prd.md) | 없음 |
| [F19-03 공개범위(프라이버시) 설정](02_feature_prds/19_favorite/F19-03_privacy-visibility-settings_prd.md) | 없음 |
| [F20-01 작성자 문의·호스트 응대·관할 이관](02_feature_prds/20_support/F20-01_inquiry_prd.md) | 없음 |
| [F20-02 원천별 운영 이슈·증빙·처리 대화](02_feature_prds/20_support/F20-02_operational-issue_prd.md) | 없음 |
| [F20-03 출처별 지원 FAQ·검색·실패 복구](02_feature_prds/20_support/F20-03_support-faq_prd.md) | 없음 |
| [F21-01 제공자 배정·프로필·상품·계약조건](02_feature_prds/21_curated/F21-01_provider-assignment_prd.md) | 없음 |
| [F21-02 참가자 서비스 이용료 첫 납부·추가 납부·자동 분담](02_feature_prds/21_curated/F21-02_participant-fee-charge_prd.md) | 없음 |
| [F21-03 제공자 정산 확정·주간 지급·지급 재처리](02_feature_prds/21_curated/F21-03_provider-settlement_prd.md) | 없음 |
| [F21-04 무료 제외·되돌리기·호스트 대납](02_feature_prds/21_curated/F21-04_free-invite-host-subsidy_prd.md) | 없음 |
| [F21-05 제공자 이용료 환불·정산 후 회수·배정 종료](02_feature_prds/21_curated/F21-05_refund-clawback_prd.md) | 없음 |
| [F21-06 수락 조건의 계약금 선납·적용·취소](02_feature_prds/21_curated/F21-06_engagement-prepayment_prd.md) | 없음 |
| [F21-07 정기모임 묶음 배정·정산](02_feature_prds/21_curated/F21-07_regular-meeting-bulk_prd.md) | 없음 |

## 출시·제품 결함과의 구분

미해결 조건은 기능 정본의 제한과 해당 실행 증거로 판정한다. 과거 ‘갭 후보 0’은 현재 모든 결함·환경 미확인이 0이라는 뜻이 아니다. [첫 출시 현황](../docs/qa/launch-status.html)과 [기능별 출시 상태](../docs/qa/feature-status.html)의 공개·확인 단계도 별도 근거가 필요하다. [QA 수용 기준](00_prd_items/11_qa_acceptance_criteria.md)에 따라 확인한 범위만 기록한다.
