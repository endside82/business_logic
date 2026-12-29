/* 이 파일은 verification/build_scenario_audit_data.mjs가 현재 저장소에서 생성한다. */
window.SCENARIO_AUDIT = {
  "asOf": "2026-12-27",
  "sourceReferenceCheck": {
    "method": "exact-controller-method-and-http-route",
    "endpointIdentityChecked": true,
    "sourceRevision": "c245474a5402fcc2aac4de9abbdcdec9b4078823"
  },
  "countingNote": "시나리오 1,276개는 상세 시나리오 문서 117개에서 식별한 제목 수이고, 상세 시나리오 문서가 없는 기능 58개는 0으로 센다. 어느 숫자도 테스트 통과율의 분모로 쓰지 않는다.",
  "totals": {
    "features": 175,
    "documentedScenarioItems": 1276,
    "definedFeatures": 117,
    "automatedTestFilesScanned": 6239,
    "journeyFilesScanned": 435,
    "unitScenarioDocuments": 117,
    "directlyLinkedAutomatedTests": 75,
    "automatedFeatureMarkers": 68,
    "automatedScenarioReferences": 75,
    "directlyLinkedJourneys": 25,
    "journeyFeatureMarkers": 34,
    "journeyScenarioReferences": 25,
    "featureLevelAutomatedProof": 127,
    "localServerE2eProof": 13,
    "localRealAccountProof": 34,
    "featureLevelChecked": 174,
    "completeEvidenceChain": 44,
    "partialEvidenceChain": 56,
    "definitionOnlyEvidence": 75,
    "traceMarkers": 858,
    "verifiedTraceRecords": 856,
    "unresolvedTraceRecords": 0,
    "retiredTraceMarkers": 2
  },
  "features": [
    {
      "id": "F01-01",
      "domain": "인증 & 온보딩",
      "name": "이메일 회원가입 & 로그인",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-01_email-signup-login/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-01_email-signup-login_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-01_email-signup-login/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F01-01:1",
            "label": "POST /api/v1/auth/signup — 이메일 가입·로그인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "signup",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/signup",
                "targetLine": 85,
                "methodLine": 86
              }
            ]
          },
          {
            "id": "F01-01:2",
            "label": "POST /api/v1/auth/login — 이메일 가입·로그인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "login",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/login",
                "targetLine": 96,
                "methodLine": 97
              }
            ]
          },
          {
            "id": "F01-01:3",
            "label": "GET /api/v1/users/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F01-02",
      "domain": "인증 & 온보딩",
      "name": "소셜 로그인",
      "scenarioCount": 9,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-02_social-login/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-02_social-login_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 9
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-02_social-login/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F01-02:1",
            "label": "POST /api/v1/auth/social — 소셜 로그인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "socialLogin",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/social",
                "targetLine": 131,
                "methodLine": 132
              }
            ]
          },
          {
            "id": "F01-02:2",
            "label": "POST /api/v1/auth/social/existing-account/email-code — 소셜 로그인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "requestSocialLinkCode",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/social/existing-account/email-code",
                "targetLine": 142,
                "methodLine": 143
              }
            ]
          },
          {
            "id": "F01-02:3",
            "label": "POST /api/v1/auth/social/existing-account/link — 소셜 로그인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "linkSocialToExistingAccount",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/social/existing-account/link",
                "targetLine": 152,
                "methodLine": 153
              }
            ]
          },
          {
            "id": "F01-02:4",
            "label": "GET /api/v1/auth/providers",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "getAuthProviderManifest",
                "httpMethod": "GET",
                "httpPath": "/api/v1/auth/providers",
                "targetLine": 161,
                "methodLine": 162
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F01-03",
      "domain": "인증 & 온보딩",
      "name": "이메일 인증",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-03_email-verification/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-03_email-verification_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-03_email-verification/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F01-03:1",
            "label": "POST /api/v1/auth/signup/email-code — 이메일 인증",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "requestSignupCode",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/signup/email-code",
                "targetLine": 65,
                "methodLine": 66
              }
            ]
          },
          {
            "id": "F01-03:2",
            "label": "POST /api/v1/auth/signup/email-code/verify — 이메일 인증",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "verifySignupCode",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/signup/email-code/verify",
                "targetLine": 75,
                "methodLine": 76
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F01-04",
      "domain": "인증 & 온보딩",
      "name": "비밀번호 재설정",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-04_password-reset/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-04_password-reset_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-04_password-reset/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F01-04:1",
            "label": "POST /api/v1/auth/password-reset/request — 비밀번호 재설정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "requestPasswordReset",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/password-reset/request",
                "targetLine": 209,
                "methodLine": 210
              }
            ]
          },
          {
            "id": "F01-04:2",
            "label": "POST /api/v1/auth/password-reset/verify — 비밀번호 재설정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "verifyPasswordResetCode",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/password-reset/verify",
                "targetLine": 220,
                "methodLine": 221
              }
            ]
          },
          {
            "id": "F01-04:3",
            "label": "POST /api/v1/auth/password-reset/confirm — 비밀번호 재설정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "confirmPasswordReset",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/password-reset/confirm",
                "targetLine": 230,
                "methodLine": 231
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F01-05",
      "domain": "인증 & 온보딩",
      "name": "토큰 갱신 & 로그아웃",
      "scenarioCount": 9,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-05_token-refresh-logout/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-05_token-refresh-logout_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 9
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-05_token-refresh-logout/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F01-05:1",
            "label": "POST /api/v1/auth/refresh — 토큰 갱신",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "refreshToken",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/refresh",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          },
          {
            "id": "F01-05:2",
            "label": "POST /api/v1/auth/logout — 로그아웃",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "logout",
                "httpMethod": "POST",
                "httpPath": "/api/v1/auth/logout",
                "targetLine": 118,
                "methodLine": 119
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F01-06",
      "domain": "인증 & 온보딩",
      "name": "온보딩",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-06_onboarding/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-06_onboarding_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-06_onboarding/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F01-06:1",
            "label": "GET /api/v1/users/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F01-06:2",
            "label": "PATCH /api/v1/users/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "modifyMyProfile",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/users/me",
                "targetLine": 91,
                "methodLine": 92
              }
            ]
          },
          {
            "id": "F01-06:3",
            "label": "POST /api/v1/users/me/onboarding/complete",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "completeOnboarding",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/onboarding/complete",
                "targetLine": 66,
                "methodLine": 67
              }
            ]
          },
          {
            "id": "F01-06:4",
            "label": "POST /api/v1/users/me/addresses",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserAddressController.java",
                "controller": "UserAddressController",
                "method": "addAddress",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/addresses",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F01-06:5",
            "label": "POST /api/v1/users/me/preference-tags",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "addTag",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/preference-tags",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F01-06:6",
            "label": "GET /api/v1/interests/catalog",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/InterestCatalogController.java",
                "controller": "InterestCatalogController",
                "method": "getCatalog",
                "httpMethod": "GET",
                "httpPath": "/api/v1/interests/catalog",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F01-07",
      "domain": "인증 & 온보딩",
      "name": "관심사 태그 관리",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-07_preference-tags/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-07_preference-tags_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-07_preference-tags/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F01-07:1",
            "label": "GET /api/v1/users/me/preference-tags — 본인 태그 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "getMyTags",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/preference-tags",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F01-07:2",
            "label": "POST /api/v1/users/me/preference-tags — 태그 단건 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "addTag",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/preference-tags",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F01-07:3",
            "label": "PUT /api/v1/users/me/preference-tags/{tagId} — 태그 단건 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "modifyTag",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/preference-tags/{tagId}",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          },
          {
            "id": "F01-07:4",
            "label": "DELETE /api/v1/users/me/preference-tags/{tagId} — 태그 단건 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "deleteTag",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/users/me/preference-tags/{tagId}",
                "targetLine": 72,
                "methodLine": 73
              }
            ]
          },
          {
            "id": "F01-07:5",
            "label": "GET /api/v1/interests/catalog — 관심사 카탈로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/InterestCatalogController.java",
                "controller": "InterestCatalogController",
                "method": "getCatalog",
                "httpMethod": "GET",
                "httpPath": "/api/v1/interests/catalog",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F01-08",
      "domain": "인증 & 온보딩",
      "name": "소셜 계정 연결 해제",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/01_auth_onboarding/F01-08_social-unlink/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/01_auth_onboarding/F01-08_social-unlink_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/01_auth_onboarding/F01-08_social-unlink/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F01-08:1",
            "label": "DELETE /api/v1/auth/social/{providerType} — 소셜 연결 해제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "unlinkSocial",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/auth/social/{providerType}",
                "targetLine": 171,
                "methodLine": 172
              }
            ]
          },
          {
            "id": "F01-08:2",
            "label": "GET /api/v1/auth/social/connections — 연결된 로그인 수단",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "getSocialConnections",
                "httpMethod": "GET",
                "httpPath": "/api/v1/auth/social/connections",
                "targetLine": 184,
                "methodLine": 185
              }
            ]
          },
          {
            "id": "F01-08:3",
            "label": "GET /api/v1/auth/providers — 활성 로그인 제공자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/AuthController.java",
                "controller": "AuthController",
                "method": "getAuthProviderManifest",
                "httpMethod": "GET",
                "httpPath": "/api/v1/auth/providers",
                "targetLine": 161,
                "methodLine": 162
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F02-01",
      "domain": "홈 피드",
      "name": "홈 피드 메인 조회",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/02_home_feed/F02-01_home-feed-main/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/02_home_feed/F02-01_home-feed-main_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/02_home_feed/F02-01_home-feed-main/backend.md",
        "total": 9,
        "verified": 9,
        "retired": 0,
        "entries": [
          {
            "id": "F02-01:1",
            "label": "GET /api/v1/home/clubs",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/main/controller/HomeController.java",
                "controller": "HomeController",
                "method": "getPopularClubs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/home/clubs",
                "targetLine": 48,
                "methodLine": 49
              }
            ]
          },
          {
            "id": "F02-01:2",
            "label": "GET /api/v1/home/plans",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/main/controller/HomeController.java",
                "controller": "HomeController",
                "method": "getNewPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/home/plans",
                "targetLine": 61,
                "methodLine": 64
              }
            ]
          },
          {
            "id": "F02-01:3",
            "label": "GET /api/v1/home/events",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/main/controller/HomeController.java",
                "controller": "HomeController",
                "method": "getUpcomingEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/home/events",
                "targetLine": 78,
                "methodLine": 79
              }
            ]
          },
          {
            "id": "F02-01:4",
            "label": "GET /api/v1/events/recommend",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getRecommendations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/recommend",
                "targetLine": 330,
                "methodLine": 331
              }
            ]
          },
          {
            "id": "F02-01:5",
            "label": "GET /api/v1/users/me/people-recommendations",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/connectivity/controller/PersonRecommendationController.java",
                "controller": "PersonRecommendationController",
                "method": "getPeopleRecommendations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/people-recommendations",
                "targetLine": 36,
                "methodLine": 37
              }
            ]
          },
          {
            "id": "F02-01:6",
            "label": "GET /api/v1/events/users/me/applications",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getMyApplications",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/users/me/applications",
                "targetLine": 552,
                "methodLine": 553
              }
            ]
          },
          {
            "id": "F02-01:7",
            "label": "GET /api/v1/users/me/wishlist",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/WishlistController.java",
                "controller": "WishlistController",
                "method": "getMyWishlist",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/wishlist",
                "targetLine": 74,
                "methodLine": 75
              }
            ]
          },
          {
            "id": "F02-01:8",
            "label": "GET /api/v1/events/{eventId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}",
                "targetLine": 155,
                "methodLine": 156
              }
            ]
          },
          {
            "id": "F02-01:9",
            "label": "GET /api/v1/events/me/todos (지금 확인할 일)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventTodoController.java",
                "controller": "EventTodoController",
                "method": "getMyTodos",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/me/todos",
                "targetLine": 31,
                "methodLine": 32
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/home/home_nav_test.dart",
          "community_app/test/widget/scope/home_feed_market_scope_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F02-02",
      "domain": "홈 피드",
      "name": "홈 피드 새로고침",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/02_home_feed/F02-02_home-feed-refresh/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/02_home_feed/F02-02_home-feed-refresh_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/02_home_feed/F02-02_home-feed-refresh/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F02-02:1",
            "label": "GET /api/v1/home/clubs",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/main/controller/HomeController.java",
                "controller": "HomeController",
                "method": "getPopularClubs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/home/clubs",
                "targetLine": 48,
                "methodLine": 49
              }
            ]
          },
          {
            "id": "F02-02:2",
            "label": "GET /api/v1/home/plans",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/main/controller/HomeController.java",
                "controller": "HomeController",
                "method": "getNewPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/home/plans",
                "targetLine": 61,
                "methodLine": 64
              }
            ]
          },
          {
            "id": "F02-02:3",
            "label": "GET /api/v1/home/events",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/main/controller/HomeController.java",
                "controller": "HomeController",
                "method": "getUpcomingEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/home/events",
                "targetLine": 78,
                "methodLine": 79
              }
            ]
          },
          {
            "id": "F02-02:4",
            "label": "GET /api/v1/events/recommend",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getRecommendations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/recommend",
                "targetLine": 330,
                "methodLine": 331
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/data/repositories/home_repository_cache_test.dart",
          "community_app/test/domain/providers/notification/event_change_push_home_refresh_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F02-03",
      "domain": "홈 피드",
      "name": "섹션 카드 진입",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/02_home_feed/F02-03_section-card-entry/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/02_home_feed/F02-03_section-card-entry_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/02_home_feed/F02-03_section-card-entry/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F02-03:1",
            "label": "GET /api/v1/events/{eventId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}",
                "targetLine": 155,
                "methodLine": 156
              }
            ]
          },
          {
            "id": "F02-03:2",
            "label": "GET /api/v1/events/recommend",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getRecommendations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/recommend",
                "targetLine": 330,
                "methodLine": 331
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/home/home_nav_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F02-04",
      "domain": "홈 피드",
      "name": "추천 이벤트 더보기·필터·무한스크롤",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/02_home_feed/F02-04_recommend-events-more/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/02_home_feed/F02-04_recommend-events-more_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/02_home_feed/F02-04_recommend-events-more/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F02-04:1",
            "label": "GET /api/v1/events/recommend — 페이지네이션 호출 (▶ Unit 03)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getRecommendations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/recommend",
                "targetLine": 330,
                "methodLine": 331
              }
            ]
          },
          {
            "id": "F02-04:2",
            "label": "PUT /api/v1/events/{eventId}/recommendation-dismissal (「관심 없어요」)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/RecommendationDismissalController.java",
                "controller": "RecommendationDismissalController",
                "method": "dismissRecommendation",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/recommendation-dismissal",
                "targetLine": 35,
                "methodLine": 36
              }
            ]
          },
          {
            "id": "F02-04:3",
            "label": "DELETE /api/v1/events/{eventId}/recommendation-dismissal (「관심 없어요」 되돌리기)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/RecommendationDismissalController.java",
                "controller": "RecommendationDismissalController",
                "method": "deleteRecommendationDismissal",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/recommendation-dismissal",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/plan_recommend_wall_clock_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F02-05",
      "domain": "홈 피드",
      "name": "검색·알림 진입점",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/02_home_feed/F02-05_search-notification-entry/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/02_home_feed/F02-05_search-notification-entry_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/02_home_feed/F02-05_search-notification-entry/backend.md",
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/audit/entry_paths_search_notification_help_test.dart",
          "community_app/test/presentation/common/navigation/app_top_bar_actions_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-01",
      "domain": "이벤트",
      "name": "이벤트 발견과 탐색",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-01_event-discovery/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-01_event-discovery_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-01_event-discovery/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F03-01:1",
            "label": "GET /api/v1/events — 이벤트 검색 & 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "searchOpenEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events",
                "targetLine": 209,
                "methodLine": 210
              }
            ]
          },
          {
            "id": "F03-01:2",
            "label": "GET /api/v1/events/recommend — 개인화 추천",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getRecommendations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/recommend",
                "targetLine": 330,
                "methodLine": 331
              }
            ]
          },
          {
            "id": "F03-01:3",
            "label": "GET /api/v1/events/{eventId}/similar — 유사 이벤트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getSimilarEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/similar",
                "targetLine": 682,
                "methodLine": 683
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_event_list_badge_matrix_test.dart",
          "community_app/integration_test/seed_event_recommendation_empty_state_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_event_list_badge_matrix_test.dart",
          "community_app/integration_test/seed_event_recommendation_empty_state_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-02",
      "domain": "이벤트",
      "name": "이벤트 상세 조회",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-02_event-detail/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-02_event-detail_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-02_event-detail/backend.md",
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F03-02:1",
            "label": "GET /api/v1/events/{eventId} — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}",
                "targetLine": 155,
                "methodLine": 156
              }
            ]
          },
          {
            "id": "F03-02:2",
            "label": "DELETE /api/v1/events/{eventId} — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "deleteEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}",
                "targetLine": 382,
                "methodLine": 383
              }
            ]
          },
          {
            "id": "F03-02:3",
            "label": "POST /api/v1/events/{eventId}/next-occurrence — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "addNextOccurrence",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/next-occurrence",
                "targetLine": 135,
                "methodLine": 136
              }
            ]
          },
          {
            "id": "F03-02:4",
            "label": "GET /api/v1/events/{eventId}/calendar — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "exportCalendar",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/calendar",
                "targetLine": 664,
                "methodLine": 665
              }
            ]
          },
          {
            "id": "F03-02:5",
            "label": "GET /api/v1/events/{eventId}/similar — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getSimilarEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/similar",
                "targetLine": 682,
                "methodLine": 683
              }
            ]
          },
          {
            "id": "F03-02:6",
            "label": "GET /api/v1/events/{eventId}/fit-preview — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/connectivity/controller/EventFitPreviewController.java",
                "controller": "EventFitPreviewController",
                "method": "getFitPreview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/fit-preview",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F03-02:7",
            "label": "POST /api/v1/events/{eventId}/prepayment/wallet — 이벤트 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "payByWallet",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayment/wallet",
                "targetLine": 166,
                "methodLine": 168
              }
            ]
          },
          {
            "id": "F03-02:8",
            "label": "POST /api/v1/taste/predictions/events/{eventId} (모임 분위기 예측)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/TastePredictionController.java",
                "controller": "TastePredictionController",
                "method": "showEventVibe",
                "httpMethod": "POST",
                "httpPath": "/api/v1/taste/predictions/events/{eventId}",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-03",
      "domain": "이벤트",
      "name": "이벤트 생성과 다음 일정·반복 일정",
      "scenarioCount": 16,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-03_event-creation/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-03_event-creation_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 16
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-03_event-creation/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F03-03:1",
            "label": "POST /api/v1/events — 이벤트 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "addEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events",
                "targetLine": 116,
                "methodLine": 117
              }
            ]
          },
          {
            "id": "F03-03:2",
            "label": "POST /api/v1/events/{eventId}/publish — DRAFT → OPEN",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "publishEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/publish",
                "targetLine": 398,
                "methodLine": 399
              }
            ]
          },
          {
            "id": "F03-03:3",
            "label": "POST /api/v1/events/{eventId}/recurring — 반복 자식 일괄 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "addRecurringEvents",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/recurring",
                "targetLine": 698,
                "methodLine": 699
              }
            ]
          },
          {
            "id": "F03-03:4",
            "label": "GET /api/v1/events/{eventId}/recurring — 반복 그룹 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getRecurringGroup",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/recurring",
                "targetLine": 752,
                "methodLine": 753
              }
            ]
          },
          {
            "id": "F03-03:5",
            "label": "POST /api/v1/events/{eventId}/next-occurrence — 다음 일정 복제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "addNextOccurrence",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/next-occurrence",
                "targetLine": 135,
                "methodLine": 136
              }
            ]
          },
          {
            "id": "F03-03:6",
            "label": "PATCH /api/v1/events/{eventId}/co-hosts/{coHostUserId}/permissions — 공동호스트 권한 변경",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventCoHostController.java",
                "controller": "EventCoHostController",
                "method": "modifyPermissions",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/co-hosts/{coHostUserId}/permissions",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/domain/providers/event/event_create_idempotency_test.dart",
          "community_app/test/domain/providers/event/recurring_event_create_commands_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "partial",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-04",
      "domain": "이벤트",
      "name": "이벤트 수정·공개·종료·취소",
      "scenarioCount": 17,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-04_event-lifecycle/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-04_event-lifecycle_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 17
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-04_event-lifecycle/backend.md",
        "total": 10,
        "verified": 10,
        "retired": 0,
        "entries": [
          {
            "id": "F03-04:1",
            "label": "PATCH /api/v1/events/{eventId} — 메타 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "modifyEvent",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}",
                "targetLine": 346,
                "methodLine": 347
              }
            ]
          },
          {
            "id": "F03-04:2",
            "label": "DELETE /api/v1/events/{eventId} — 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "deleteEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}",
                "targetLine": 382,
                "methodLine": 383
              }
            ]
          },
          {
            "id": "F03-04:3",
            "label": "POST /api/v1/events/{eventId}/publish — DRAFT → OPEN",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "publishEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/publish",
                "targetLine": 398,
                "methodLine": 399
              }
            ]
          },
          {
            "id": "F03-04:4",
            "label": "POST /api/v1/events/{eventId}/close — OPEN → CLOSED",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "closeEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/close",
                "targetLine": 438,
                "methodLine": 439
              }
            ]
          },
          {
            "id": "F03-04:5",
            "label": "POST /api/v1/events/{eventId}/cancel — 취소 (환불 + 알림)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "cancelEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/cancel",
                "targetLine": 469,
                "methodLine": 470
              }
            ]
          },
          {
            "id": "F03-04:6",
            "label": "POST /api/v1/events/{eventId}/reschedule-proposals",
            "status": "verified",
            "note": "옛 reschedule PATCH는 제거됐으며 일정 변경 제안 생성으로 연결한다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "addProposal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/reschedule-proposals",
                "targetLine": 65,
                "methodLine": 66
              }
            ]
          },
          {
            "id": "F03-04:7",
            "label": "POST /api/v1/events/{eventId}/announce — 참석자 공지 fanout (C-03)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "announceToAttendees",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/announce",
                "targetLine": 803,
                "methodLine": 804
              }
            ]
          },
          {
            "id": "F03-04:8",
            "label": "반복 모임 이후 회차 수정",
            "status": "verified",
            "note": "같은 절에 함께 적힌 수정·취소 위치를 각각 연결했다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "modifyFutureEvents",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/recurring",
                "targetLine": 717,
                "methodLine": 718
              }
            ]
          },
          {
            "id": "F03-04:9",
            "label": "반복 모임 이후 회차 취소",
            "status": "verified",
            "note": "같은 절에 함께 적힌 수정·취소 위치를 각각 연결했다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "cancelAllFutureEvents",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/recurring",
                "targetLine": 737,
                "methodLine": 738
              }
            ]
          },
          {
            "id": "F03-04:10",
            "label": "PATCH /api/v1/events/{eventId}/location-share — 모임 위치 공유 허용 변경",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "changeLocationShare",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/location-share",
                "targetLine": 369,
                "methodLine": 370
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/core/storage/event_edit_draft_storage_test.dart",
          "community_app/test/data/repositories/recurring_event_update_wire_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-05",
      "domain": "이벤트",
      "name": "이벤트 신청·참석·본인 취소",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-05_event-attendance/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-05_event-attendance_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-05_event-attendance/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F03-05:1",
            "label": "POST /api/v1/events/{eventId}/capacity — 참석 등록 (대기열 자동 분기)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "attend",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/capacity",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F03-05:2",
            "label": "DELETE /api/v1/events/{eventId}/capacity — 참석/대기 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "cancel",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/capacity",
                "targetLine": 86,
                "methodLine": 87
              }
            ]
          },
          {
            "id": "F03-05:3",
            "label": "GET /api/v1/events/{eventId}/capacity/me — 내 참석 상태",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "getMyAttendance",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/capacity/me",
                "targetLine": 276,
                "methodLine": 277
              }
            ]
          },
          {
            "id": "F03-05:4",
            "label": "POST /api/v1/events/{eventId}/apply — 심사 또는 선입금 신청",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "applyToEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/apply",
                "targetLine": 493,
                "methodLine": 494
              }
            ]
          },
          {
            "id": "F03-05:5",
            "label": "DELETE /api/v1/events/{eventId}/apply — 신청 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "cancelApplication",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/apply",
                "targetLine": 518,
                "methodLine": 519
              }
            ]
          },
          {
            "id": "F03-05:6",
            "label": "GET /api/v1/events/users/me/applications — 내 신청 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getMyApplications",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/users/me/applications",
                "targetLine": 552,
                "methodLine": 553
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 6,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/event/event_apply_confirm_sheet_message_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/audit/entry_paths_search_notification_help_test.dart",
          "community_app/test/audit/entry_paths_support_case_result_test.dart",
          "community_app/test/core/router/user_guide_detail_public_route_test.dart",
          "community_app/test/presentation/event/event_attendance_guidance_cards_test.dart",
          "community_app/test/showcase/guide_rest_c_test.dart",
          "community_app/test/widget/event/event_apply_confirm_sheet_message_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F03-06",
      "domain": "이벤트",
      "name": "신청서 승인·거절과 일괄 처리",
      "scenarioCount": 13,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-06_application-review/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-06_application-review_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 13
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-06_application-review/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F03-06:1",
            "label": "GET /api/v1/events/{eventId}/applications — 신청서 목록 (호스트)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getApplications",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/applications",
                "targetLine": 539,
                "methodLine": 540
              }
            ]
          },
          {
            "id": "F03-06:2",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/approve — 승인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "approveApplication",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/approve",
                "targetLine": 565,
                "methodLine": 566
              }
            ]
          },
          {
            "id": "F03-06:3",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/reject — 거절",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "rejectApplication",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/reject",
                "targetLine": 585,
                "methodLine": 586
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/widget/event/application_decision_failure_keeps_list_test.dart",
          "community_app/test/widget/event/application_decision_sheet_wait_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-07",
      "domain": "이벤트",
      "name": "정원 설정·대기열·모집 관리",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-07_capacity-and-waitlist/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-07_capacity-and-waitlist_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-07_capacity-and-waitlist/backend.md",
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F03-07:1",
            "label": "GET /api/v1/events/{eventId}/capacity/settings — 정원 설정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "getSettings",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/capacity/settings",
                "targetLine": 316,
                "methodLine": 317
              }
            ]
          },
          {
            "id": "F03-07:2",
            "label": "PUT /api/v1/events/{eventId}/capacity/settings — 정원 설정 저장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "modifySettings",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/capacity/settings",
                "targetLine": 292,
                "methodLine": 293
              }
            ]
          },
          {
            "id": "F03-07:3",
            "label": "GET /api/v1/events/{eventId}/waitlist — 권한에 맞는 대기 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/AttendanceController.java",
                "controller": "AttendanceController",
                "method": "getWaitlist",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/waitlist",
                "targetLine": 139,
                "methodLine": 140
              }
            ]
          },
          {
            "id": "F03-07:4",
            "label": "POST /api/v1/events/{eventId}/capacity/{userId}/promote — 회원 수동 승격",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "promoteManual",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/capacity/{userId}/promote",
                "targetLine": 169,
                "methodLine": 170
              }
            ]
          },
          {
            "id": "F03-07:5",
            "label": "POST /api/v1/events/{eventId}/capacity/attendance/{attendanceId}/promote — 게스트 참석 행 수동 승격",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "promoteManualByAttendanceId",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/capacity/attendance/{attendanceId}/promote",
                "targetLine": 193,
                "methodLine": 194
              }
            ]
          },
          {
            "id": "F03-07:6",
            "label": "DELETE /api/v1/events/{eventId}/capacity/{userId} — 참가자 제거와 결제 정리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "deleteByHost",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/capacity/{userId}",
                "targetLine": 143,
                "methodLine": 144
              }
            ]
          },
          {
            "id": "F03-07:7",
            "label": "POST /api/v1/events/{eventId}/registration/close — 모집 마감",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/AttendanceController.java",
                "controller": "AttendanceController",
                "method": "closeEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/registration/close",
                "targetLine": 204,
                "methodLine": 205
              },
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "closeEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/capacity/close",
                "targetLine": 245,
                "methodLine": 246
              }
            ]
          },
          {
            "id": "F03-07:8",
            "label": "POST /api/v1/events/{eventId}/registration/reopen — 모집 다시 시작",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/AttendanceController.java",
                "controller": "AttendanceController",
                "method": "reopenEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/registration/reopen",
                "targetLine": 220,
                "methodLine": 221
              },
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "reopenEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/capacity/reopen",
                "targetLine": 261,
                "methodLine": 262
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/event/capacity_settings_save_rejection_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-08",
      "domain": "이벤트",
      "name": "QR·코드·직접 체크인",
      "scenarioCount": 15,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-08_qr-checkin/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-08_qr-checkin_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 15
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-08_qr-checkin/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F03-08:1",
            "label": "GET /api/v1/events/{eventId}/check-in/qr — QR/단축코드 발급",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CheckInController.java",
                "controller": "CheckInController",
                "method": "generateQrToken",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/check-in/qr",
                "targetLine": 53,
                "methodLine": 54
              }
            ]
          },
          {
            "id": "F03-08:2",
            "label": "POST /api/v1/events/{eventId}/check-in — QR 토큰으로 체크인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CheckInController.java",
                "controller": "CheckInController",
                "method": "checkIn",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/check-in",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          },
          {
            "id": "F03-08:3",
            "label": "POST /api/v1/events/{eventId}/check-in/short-code — 6자리 코드 체크인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CheckInController.java",
                "controller": "CheckInController",
                "method": "checkInByShortCode",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/check-in/short-code",
                "targetLine": 98,
                "methodLine": 99
              }
            ]
          },
          {
            "id": "F03-08:4",
            "label": "POST /api/v1/events/{eventId}/check-in/batch",
            "status": "verified",
            "note": "수동 체크인은 참가 행 번호 목록의 일괄 요청이다. 옛 사용자 번호 단건 입구는 제거됐다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CheckInController.java",
                "controller": "CheckInController",
                "method": "batchManualCheckIn",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/check-in/batch",
                "targetLine": 117,
                "methodLine": 118
              }
            ]
          },
          {
            "id": "F03-08:5",
            "label": "GET /api/v1/events/{eventId}/check-in/stats — 체크인 통계",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CheckInController.java",
                "controller": "CheckInController",
                "method": "getCheckInStats",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/check-in/stats",
                "targetLine": 152,
                "methodLine": 153
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/event/qr_check_in_batch_toast_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/event/event_attendance_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F03-09",
      "domain": "이벤트",
      "name": "이벤트 사진첩",
      "scenarioCount": 17,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-09_event-photos/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-09_event-photos_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 17
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-09_event-photos/backend.md",
        "total": 15,
        "verified": 15,
        "retired": 0,
        "entries": [
          {
            "id": "F03-09:1",
            "label": "GET /api/v1/events/{eventId}/photos — 앨범 + 사진 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "getPhotos",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/photos",
                "targetLine": 55,
                "methodLine": 56
              }
            ]
          },
          {
            "id": "F03-09:2",
            "label": "POST /api/v1/events/{eventId}/photos — 사진 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "uploadPhoto",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/photos",
                "targetLine": 79,
                "methodLine": 80
              }
            ]
          },
          {
            "id": "F03-09:3",
            "label": "DELETE /api/v1/events/{eventId}/photos/{photoId} — 사진 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "deletePhoto",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/photos/{photoId}",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          },
          {
            "id": "F03-09:4",
            "label": "POST /api/v1/events/{eventId}/photos/batch — 다중 사진 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "uploadPhotosBatch",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/photos/batch",
                "targetLine": 93,
                "methodLine": 94
              }
            ]
          },
          {
            "id": "F03-09:5",
            "label": "GET /api/v1/events/{eventId}/photos/download-links — 다운로드 링크 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "getDownloadLinks",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/photos/download-links",
                "targetLine": 121,
                "methodLine": 122
              }
            ]
          },
          {
            "id": "F03-09:6",
            "label": "POST /api/v1/events/{eventId}/photos/{photoId}/like — 좋아요 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "likePhoto",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/photos/{photoId}/like",
                "targetLine": 137,
                "methodLine": 138
              }
            ]
          },
          {
            "id": "F03-09:7",
            "label": "DELETE /api/v1/events/{eventId}/photos/{photoId}/like — 좋아요 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "unlikePhoto",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/photos/{photoId}/like",
                "targetLine": 151,
                "methodLine": 152
              }
            ]
          },
          {
            "id": "F03-09:8",
            "label": "POST /api/v1/events/{eventId}/photos/{photoId}/report — 사진 신고",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "reportPhoto",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/photos/{photoId}/report",
                "targetLine": 165,
                "methodLine": 166
              }
            ]
          },
          {
            "id": "F03-09:9",
            "label": "PATCH /api/v1/events/{eventId}/photos/{photoId}/hide — 사진 숨김·해제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "setPhotoHidden",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/photos/{photoId}/hide",
                "targetLine": 180,
                "methodLine": 181
              }
            ]
          },
          {
            "id": "F03-09:10",
            "label": "PATCH /api/v1/events/{eventId}/photo-album/cover — 대표 사진 지정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "setAlbumCover",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/photo-album/cover",
                "targetLine": 199,
                "methodLine": 200
              }
            ]
          },
          {
            "id": "F03-09:11",
            "label": "PATCH /api/v1/events/{eventId}/photo-album/extend — 만료 연장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "extendAlbum",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/photo-album/extend",
                "targetLine": 213,
                "methodLine": 214
              }
            ]
          },
          {
            "id": "F03-09:12",
            "label": "PATCH /api/v1/events/{eventId}/photo-album/lock — 앨범 잠금·해제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "setAlbumLocked",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/photo-album/lock",
                "targetLine": 226,
                "methodLine": 227
              }
            ]
          },
          {
            "id": "F03-09:13",
            "label": "POST /api/v1/events/{eventId}/photo-album/restore — 만료 앨범 복구",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "restoreAlbum",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/photo-album/restore",
                "targetLine": 240,
                "methodLine": 241
              }
            ]
          },
          {
            "id": "F03-09:14",
            "label": "POST /api/v1/events/{eventId}/photo-album/cleanup — 앨범 강제 정리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "cleanupAlbum",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/photo-album/cleanup",
                "targetLine": 253,
                "methodLine": 254
              }
            ]
          },
          {
            "id": "F03-09:15",
            "label": "GET /api/v1/events/{eventId}/photos/mine — 내가 올린 사진 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPhotoController.java",
                "controller": "EventPhotoController",
                "method": "getMyPhotos",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/photos/mine",
                "targetLine": 67,
                "methodLine": 68
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/widget/event/event_photo_upload_retry_test.dart",
          "community_app/test/widget/event/photo_upload_sheet_wait_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F03-10",
      "domain": "이벤트",
      "name": "이벤트와 플랜 연결",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-10_event-plan-link/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-10_event-plan-link_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-10_event-plan-link/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F03-10:1",
            "label": "GET /api/v1/events/{eventId}/plans — 매핑 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPlanMapController.java",
                "controller": "EventPlanMapController",
                "method": "getEventPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/plans",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F03-10:2",
            "label": "POST /api/v1/events/{eventId}/plans — 매핑 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPlanMapController.java",
                "controller": "EventPlanMapController",
                "method": "addPlanToEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/plans",
                "targetLine": 46,
                "methodLine": 47
              }
            ]
          },
          {
            "id": "F03-10:3",
            "label": "PATCH /api/v1/events/{eventId}/plans/{mapId} — 매핑 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPlanMapController.java",
                "controller": "EventPlanMapController",
                "method": "modifyMapping",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/plans/{mapId}",
                "targetLine": 60,
                "methodLine": 61
              }
            ]
          },
          {
            "id": "F03-10:4",
            "label": "DELETE /api/v1/events/{eventId}/plans/{mapId} — 매핑 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPlanMapController.java",
                "controller": "EventPlanMapController",
                "method": "deletePlanFromEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/plans/{mapId}",
                "targetLine": 87,
                "methodLine": 88
              }
            ]
          },
          {
            "id": "F03-10:5",
            "label": "POST /api/v1/events/{eventId}/plans/{mapId}/toggle-active — 활성 토글",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPlanMapController.java",
                "controller": "EventPlanMapController",
                "method": "toggleActive",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/plans/{mapId}/toggle-active",
                "targetLine": 101,
                "methodLine": 102
              }
            ]
          },
          {
            "id": "F03-10:6",
            "label": "PUT /api/v1/events/{eventId}/plans/order — 전체 연결 순서 저장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventPlanMapController.java",
                "controller": "EventPlanMapController",
                "method": "reorderPlans",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/plans/order",
                "targetLine": 74,
                "methodLine": 75
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F03-11",
      "domain": "이벤트",
      "name": "찜한 이벤트",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-11_wishlist/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-11_wishlist_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-11_wishlist/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F03-11:1",
            "label": "POST /api/v1/events/{eventId}/wishlist — 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/WishlistController.java",
                "controller": "WishlistController",
                "method": "add",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/wishlist",
                "targetLine": 44,
                "methodLine": 45
              }
            ]
          },
          {
            "id": "F03-11:2",
            "label": "DELETE /api/v1/events/{eventId}/wishlist — 제거",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/WishlistController.java",
                "controller": "WishlistController",
                "method": "delete",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/wishlist",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F03-11:3",
            "label": "GET /api/v1/users/me/wishlist — 내 찜 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/WishlistController.java",
                "controller": "WishlistController",
                "method": "getMyWishlist",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/wishlist",
                "targetLine": 74,
                "methodLine": 75
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_event_wishlist_toggle_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_event_wishlist_toggle_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p61_event_wishlist_toggle_matrix.sh"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-12",
      "domain": "이벤트",
      "name": "내 이벤트와 참석 변경 기록",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/03_event/F03-12_my-events/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-12_my-events_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/03_event/F03-12_my-events/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F03-12:1",
            "label": "GET /api/v1/events/me — 내가 호스트인 이벤트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "searchMyEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/me",
                "targetLine": 223,
                "methodLine": 224
              }
            ]
          },
          {
            "id": "F03-12:2",
            "label": "GET /api/v1/events/users/me/applications — 내 신청 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getMyApplications",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/users/me/applications",
                "targetLine": 552,
                "methodLine": 553
              }
            ]
          },
          {
            "id": "F03-12:3",
            "label": "GET /api/v1/events/{eventId}/capacity/logs — 참석 변경 로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/CapacityController.java",
                "controller": "CapacityController",
                "method": "getLogs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/capacity/logs",
                "targetLine": 229,
                "methodLine": 230
              }
            ]
          },
          {
            "id": "F03-12:4",
            "label": "GET /api/v1/events/me/history — 지난 주최 이벤트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "searchMyEventHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/me/history",
                "targetLine": 250,
                "methodLine": 251
              }
            ]
          },
          {
            "id": "F03-12:5",
            "label": "GET /api/v1/events/me/attended — 참석한 종료 이벤트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "searchMyAttendedHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/me/attended",
                "targetLine": 264,
                "methodLine": 265
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-13",
      "domain": "이벤트",
      "name": "이벤트 참가비 선입금·은행 확인·환불 기록",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-13_event-prepayment_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-13_event-prepayment_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 15,
        "verified": 15,
        "retired": 0,
        "entries": [
          {
            "id": "F03-13:1",
            "label": "GET /api/v1/events/{eventId}/prepayment/bank-instructions — 본인 입금 안내",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "getBankInstructions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayment/bank-instructions",
                "targetLine": 68,
                "methodLine": 71
              }
            ]
          },
          {
            "id": "F03-13:2",
            "label": "GET /api/v1/events/{eventId}/prepayment/me — 본인 최신 결제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "getMyPayment",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayment/me",
                "targetLine": 83,
                "methodLine": 86
              }
            ]
          },
          {
            "id": "F03-13:3",
            "label": "GET /api/v1/events/{eventId}/prepayment/me/payments — 본인 결제 이력",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "getMyPayments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayment/me/payments",
                "targetLine": 98,
                "methodLine": 101
              }
            ]
          },
          {
            "id": "F03-13:4",
            "label": "GET /api/v1/events/{eventId}/prepayment/bank/pending — 입금 확인 대기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "getPendingBankQueue",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayment/bank/pending",
                "targetLine": 130,
                "methodLine": 133
              }
            ]
          },
          {
            "id": "F03-13:5",
            "label": "GET /api/v1/events/{eventId}/prepayment/payments — 상태별 은행 결제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "getBankPayments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayment/payments",
                "targetLine": 146,
                "methodLine": 149
              }
            ]
          },
          {
            "id": "F03-13:6",
            "label": "POST /api/v1/events/{eventId}/prepayment/wallet — 지갑 납부와 필수 키",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "payByWallet",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayment/wallet",
                "targetLine": 166,
                "methodLine": 168
              }
            ]
          },
          {
            "id": "F03-13:7",
            "label": "POST /api/v1/events/{eventId}/prepayment/bank-declare — 입금 신고",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "bankDeclare",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayment/bank-declare",
                "targetLine": 189,
                "methodLine": 190
              }
            ]
          },
          {
            "id": "F03-13:8",
            "label": "POST /api/v1/events/{eventId}/prepayment/point-conversion — 호스트 포인트 전환",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "convertPrepaymentToPoint",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayment/point-conversion",
                "targetLine": 203,
                "methodLine": 206
              }
            ]
          },
          {
            "id": "F03-13:9",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/bank-confirm — 입금 확인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "bankConfirm",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/bank-confirm",
                "targetLine": 221,
                "methodLine": 224
              }
            ]
          },
          {
            "id": "F03-13:10",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/bank-reject — 입금 거절",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "bankReject",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/bank-reject",
                "targetLine": 271,
                "methodLine": 274
              }
            ]
          },
          {
            "id": "F03-13:11",
            "label": "POST /api/v1/events/{eventId}/prepayment/refund-receipt — 본인 반환 수령 확인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "confirmRefundReceipt",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayment/refund-receipt",
                "targetLine": 293,
                "methodLine": 296
              }
            ]
          },
          {
            "id": "F03-13:12",
            "label": "POST /api/v1/events/{eventId}/payments/{paymentId}/close-not-received — 미입금 종결",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "closeNotReceived",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/payments/{paymentId}/close-not-received",
                "targetLine": 430,
                "methodLine": 433
              }
            ]
          },
          {
            "id": "F03-13:13",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/refund-bank-confirm — 은행 반환 완료 기록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "refundBankConfirm",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/refund-bank-confirm",
                "targetLine": 450,
                "methodLine": 453
              }
            ]
          },
          {
            "id": "F03-13:14",
            "label": "POST /api/v1/events/{eventId}/payments/{paymentId}/deposit-received — 환불 대기의 입금 확인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "confirmLateDeposit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/payments/{paymentId}/deposit-received",
                "targetLine": 374,
                "methodLine": 377
              }
            ]
          },
          {
            "id": "F03-13:15",
            "label": "POST /api/v1/events/{eventId}/payments/{paymentId}/undo-deposit-received — 환불 대기의 입금 확인 되돌리기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "undoLateDeposit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/payments/{paymentId}/undo-deposit-received",
                "targetLine": 395,
                "methodLine": 397
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/core/router/event_payment_queue_route_gate_test.dart",
          "community_app/test/widget/event/event_bank_declare_refusal_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/event/event_payment_policy_guidance_card_test.dart",
          "community_app/test/presentation/money_wallet_unit_sites_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "partial",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-14",
      "domain": "이벤트",
      "name": "이동수단 공통 설정",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-14_event-transport-mode_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-14_event-transport-mode_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F03-14:1",
            "label": "GET /api/v1/events/{eventId}/transport/coordination — 조율 현황 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "overview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination",
                "targetLine": 37,
                "methodLine": 38
              }
            ]
          },
          {
            "id": "F03-14:2",
            "label": "PUT /api/v1/events/{eventId}/transport/coordination/policy — 현재 정책 저장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "policy",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/policy",
                "targetLine": 62,
                "methodLine": 63
              }
            ]
          },
          {
            "id": "F03-14:3",
            "label": "GET /api/v1/events/{eventId}/transport — 기존 설정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/EventTransportController.java",
                "controller": "EventTransportController",
                "method": "getConfig",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/transport",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F03-14:4",
            "label": "PUT /api/v1/events/{eventId}/transport/config — 구형 쓰기 종료 오류",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/EventTransportController.java",
                "controller": "EventTransportController",
                "method": "modifyConfig",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/transport/config",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/event/transport_coordination_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-15",
      "domain": "이벤트",
      "name": "카풀 지원·개별 이동",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-15_event-carpool_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-15_event-carpool_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 10,
        "verified": 10,
        "retired": 0,
        "entries": [
          {
            "id": "F03-15:1",
            "label": "GET /api/v1/events/{eventId}/transport/offers — 지원 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleOfferController.java",
                "controller": "VehicleOfferController",
                "method": "get",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/transport/offers",
                "targetLine": 35,
                "methodLine": 36
              }
            ]
          },
          {
            "id": "F03-15:2",
            "label": "POST /api/v1/events/{eventId}/transport/offers — 지원 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleOfferController.java",
                "controller": "VehicleOfferController",
                "method": "add",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/offers",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          },
          {
            "id": "F03-15:3",
            "label": "PUT /api/v1/events/{eventId}/transport/offers/{offerId} — 지원 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleOfferController.java",
                "controller": "VehicleOfferController",
                "method": "modify",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/transport/offers/{offerId}",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F03-15:4",
            "label": "POST /api/v1/events/{eventId}/transport/offers/{offerId}/withdraw — 지원 철회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleOfferController.java",
                "controller": "VehicleOfferController",
                "method": "withdraw",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/offers/{offerId}/withdraw",
                "targetLine": 71,
                "methodLine": 73
              }
            ]
          },
          {
            "id": "F03-15:5",
            "label": "POST /api/v1/events/{eventId}/transport/offers/{offerId}/decision — 지원 결정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleOfferController.java",
                "controller": "VehicleOfferController",
                "method": "decide",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/offers/{offerId}/decision",
                "targetLine": 84,
                "methodLine": 85
              }
            ]
          },
          {
            "id": "F03-15:6",
            "label": "PUT /api/v1/events/{eventId}/transport/coordination/my-intent — 이동 의사",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "intent",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/my-intent",
                "targetLine": 74,
                "methodLine": 75
              }
            ]
          },
          {
            "id": "F03-15:7",
            "label": "POST /api/v1/events/{eventId}/transport/vehicles/{vehicleId}/cancel — 운행 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportLifecycleController.java",
                "controller": "TransportLifecycleController",
                "method": "cancel",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/vehicles/{vehicleId}/cancel",
                "targetLine": 31,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F03-15:8",
            "label": "POST /api/v1/events/{eventId}/transport/leave — 이동 조율 종료",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportLifecycleController.java",
                "controller": "TransportLifecycleController",
                "method": "leave",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/leave",
                "targetLine": 58,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F03-15:9",
            "label": "POST /api/v1/events/{eventId}/transport/coordination/vehicles/{vehicleId}/replacement — 지원 차량 교체",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "replace",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/vehicles/{vehicleId}/replacement",
                "targetLine": 123,
                "methodLine": 124
              }
            ]
          },
          {
            "id": "F03-15:10",
            "label": "POST /api/v1/events/{eventId}/vehicles/{vehicleId}/report — 차량 소유자 신고",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/EventVehicleReportController.java",
                "controller": "EventVehicleReportController",
                "method": "reportVehicle",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/vehicles/{vehicleId}/report",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-16",
      "domain": "이벤트",
      "name": "대절 버스와 자리 배정",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-16_event-bus-charter_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-16_event-bus-charter_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F03-16:1",
            "label": "POST /api/v1/events/{eventId}/transport/coordination/buses — 버스 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "addBus",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/buses",
                "targetLine": 87,
                "methodLine": 88
              }
            ]
          },
          {
            "id": "F03-16:2",
            "label": "POST /api/v1/events/{eventId}/transport/coordination/assignments — 주최자 일괄 조정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "adjust",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/assignments",
                "targetLine": 99,
                "methodLine": 100
              }
            ]
          },
          {
            "id": "F03-16:3",
            "label": "POST /api/v1/events/{eventId}/transport/coordination/my-assignment — 본인 배정·비우기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportCoordinationController.java",
                "controller": "TransportCoordinationController",
                "method": "moveSelf",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/my-assignment",
                "targetLine": 111,
                "methodLine": 112
              }
            ]
          },
          {
            "id": "F03-16:4",
            "label": "POST /api/v1/events/{eventId}/transport/coordination/vehicles/{vehicleId}/layout — 좌석 방식 변경",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportLayoutController.java",
                "controller": "TransportLayoutController",
                "method": "change",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/vehicles/{vehicleId}/layout",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F03-16:5",
            "label": "GET /api/v1/events/{eventId}/transport/coordination/vehicles/{vehicleId}/layout-changes — 좌석 방식 변경 기록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/TransportLayoutController.java",
                "controller": "TransportLayoutController",
                "method": "history",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/transport/coordination/vehicles/{vehicleId}/layout-changes",
                "targetLine": 44,
                "methodLine": 45
              }
            ]
          },
          {
            "id": "F03-16:6",
            "label": "POST /api/v1/events/{eventId}/vehicles/{vehicleId}/seats/{seatNo}/report — 자리 점유자 신고",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/EventVehicleReportController.java",
                "controller": "EventVehicleReportController",
                "method": "reportSeat",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/vehicles/{vehicleId}/seats/{seatNo}/report",
                "targetLine": 41,
                "methodLine": 42
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/event/transport_coordination_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-17",
      "domain": "이벤트",
      "name": "차량 좌석 배치도 운영",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-17_vehicle-layout-catalog_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-17_vehicle-layout-catalog_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 11,
        "verified": 11,
        "retired": 0,
        "entries": [
          {
            "id": "F03-17:1",
            "label": "GET /admin/v1/manage/vehicle-layouts — 관리 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "get",
                "httpMethod": "GET",
                "httpPath": "/admin/v1/manage/vehicle-layouts",
                "targetLine": 42,
                "methodLine": 43
              }
            ]
          },
          {
            "id": "F03-17:2",
            "label": "GET /admin/v1/manage/vehicle-layouts/{vehicleLayoutId} — 관리 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "detail",
                "httpMethod": "GET",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          },
          {
            "id": "F03-17:3",
            "label": "POST /admin/v1/manage/vehicle-layouts — 빈 배치도 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "add",
                "httpMethod": "POST",
                "httpPath": "/admin/v1/manage/vehicle-layouts",
                "targetLine": 64,
                "methodLine": 65
              }
            ]
          },
          {
            "id": "F03-17:4",
            "label": "PUT /admin/v1/manage/vehicle-layouts/{vehicleLayoutId} — 이름·설명 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "modify",
                "httpMethod": "PUT",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}",
                "targetLine": 77,
                "methodLine": 78
              }
            ]
          },
          {
            "id": "F03-17:5",
            "label": "POST /admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/clone — 원본·좌석 복제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "cloneLayout",
                "httpMethod": "POST",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/clone",
                "targetLine": 90,
                "methodLine": 91
              }
            ]
          },
          {
            "id": "F03-17:6",
            "label": "DELETE /admin/v1/manage/vehicle-layouts/{vehicleLayoutId} — 미사용 비활성 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "delete",
                "httpMethod": "DELETE",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F03-17:7",
            "label": "POST /admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/seats — 좌석표 저장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "registerSeatMap",
                "httpMethod": "POST",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/seats",
                "targetLine": 118,
                "methodLine": 119
              }
            ]
          },
          {
            "id": "F03-17:8",
            "label": "POST /admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/verify — 실물 확인 기록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "verify",
                "httpMethod": "POST",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/verify",
                "targetLine": 131,
                "methodLine": 132
              }
            ]
          },
          {
            "id": "F03-17:9",
            "label": "PATCH /admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/active — 사용 시작·중지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/admin-app/src/main/java/com/endside/community/event/controller/ManageVehicleLayoutController.java",
                "controller": "ManageVehicleLayoutController",
                "method": "setActive",
                "httpMethod": "PATCH",
                "httpPath": "/admin/v1/manage/vehicle-layouts/{vehicleLayoutId}/active",
                "targetLine": 144,
                "methodLine": 145
              }
            ]
          },
          {
            "id": "F03-17:10",
            "label": "GET /api/v1/vehicle-layouts/verified — 확인된 종류별 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleLayoutController.java",
                "controller": "VehicleLayoutController",
                "method": "verified",
                "httpMethod": "GET",
                "httpPath": "/api/v1/vehicle-layouts/verified",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F03-17:11",
            "label": "GET /api/v1/vehicle-layouts/{vehicleLayoutId}/seats — 좌석표 읽기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/transport/controller/VehicleLayoutController.java",
                "controller": "VehicleLayoutController",
                "method": "seats",
                "httpMethod": "GET",
                "httpPath": "/api/v1/vehicle-layouts/{vehicleLayoutId}/seats",
                "targetLine": 44,
                "methodLine": 45
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_admin_front/e2e/vehicle-layouts.spec.ts"
        ],
        "markerCandidateFiles": [
          "community_api/api-app/src/test/java/com/endside/community/event/transport/service/TransportCoordinationCommitTest.java",
          "community_app/test/presentation/event/reschedule_proposal_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_admin_front/e2e/vehicle-layouts.spec.ts"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-18",
      "domain": "이벤트",
      "name": "이벤트 구성 통계",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-18_event-demographics_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-18_event-demographics_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F03-18:1",
            "label": "GET /api/v1/events/{eventId}/demographics — 구성 통계",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "getEventDemographics",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/demographics",
                "targetLine": 193,
                "methodLine": 194
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/async_value_samples/support_inquiry_dispute_samples_test.dart",
          "community_app/test/presentation/curated/service_assignment_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-19",
      "domain": "이벤트",
      "name": "일정 변경 제안·참가자 합의 (RS-002)",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-19_event-reschedule-consent_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-19_event-reschedule-consent_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 7,
        "verified": 7,
        "retired": 0,
        "entries": [
          {
            "id": "F03-19:1",
            "label": "POST /api/v1/events/{eventId}/reschedule-proposals — 변경 제안",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "addProposal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/reschedule-proposals",
                "targetLine": 65,
                "methodLine": 66
              }
            ]
          },
          {
            "id": "F03-19:2",
            "label": "GET /api/v1/events/{eventId}/reschedule-proposals/{batchId} — 주최 측 동의 현황",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "getBatch",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/reschedule-proposals/{batchId}",
                "targetLine": 87,
                "methodLine": 88
              }
            ]
          },
          {
            "id": "F03-19:3",
            "label": "POST /api/v1/events/{eventId}/reschedule-proposals/{batchId}/apply — 변경 확정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "applyBatch",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/reschedule-proposals/{batchId}/apply",
                "targetLine": 101,
                "methodLine": 102
              }
            ]
          },
          {
            "id": "F03-19:4",
            "label": "DELETE /api/v1/events/{eventId}/reschedule-proposals/{batchId} — 제안 철회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "withdrawBatch",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/reschedule-proposals/{batchId}",
                "targetLine": 131,
                "methodLine": 132
              }
            ]
          },
          {
            "id": "F03-19:5",
            "label": "POST /api/v1/reschedule-proposals/{proposalId}/response — 본인 동의·거절",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "respond",
                "httpMethod": "POST",
                "httpPath": "/api/v1/reschedule-proposals/{proposalId}/response",
                "targetLine": 146,
                "methodLine": 147
              }
            ]
          },
          {
            "id": "F03-19:6",
            "label": "GET /api/v1/me/reschedule-proposals/{proposalId} — 본인 제안 단건",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "getMyProposal",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/reschedule-proposals/{proposalId}",
                "targetLine": 164,
                "methodLine": 165
              }
            ]
          },
          {
            "id": "F03-19:7",
            "label": "GET /api/v1/me/reschedule-proposals — 본인 제안 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/reschedule/controller/RescheduleProposalController.java",
                "controller": "RescheduleProposalController",
                "method": "getMyProposals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/reschedule-proposals",
                "targetLine": 178,
                "methodLine": 179
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/event/event_photo_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F03-20",
      "domain": "이벤트",
      "name": "이벤트 노쇼 관리",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/03_event/F03-20_event-no-show_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/03_event/F03-20_event-no-show_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 12,
        "verified": 12,
        "retired": 0,
        "entries": [
          {
            "id": "F03-20:1",
            "label": "POST /api/v1/events/{eventId}/no-shows — 단건 확정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "confirm",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/no-shows",
                "targetLine": 51,
                "methodLine": 52
              }
            ]
          },
          {
            "id": "F03-20:2",
            "label": "POST /api/v1/events/{eventId}/no-shows/batch — 일괄 확정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "confirmBatch",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/no-shows/batch",
                "targetLine": 66,
                "methodLine": 67
              }
            ]
          },
          {
            "id": "F03-20:3",
            "label": "GET /api/v1/events/{eventId}/no-shows — 조회자별 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "get",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/no-shows",
                "targetLine": 80,
                "methodLine": 81
              }
            ]
          },
          {
            "id": "F03-20:4",
            "label": "POST /api/v1/events/{eventId}/no-shows/{noShowId}/appeal — 모임 안 직접 소명",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "appeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/no-shows/{noShowId}/appeal",
                "targetLine": 94,
                "methodLine": 95
              }
            ]
          },
          {
            "id": "F03-20:5",
            "label": "GET /api/v1/events/{eventId}/no-shows/{noShowId}/appeal-evidence/{fileId}/download-url — 소명 자료",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "appealEvidenceDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/no-shows/{noShowId}/appeal-evidence/{fileId}/download-url",
                "targetLine": 112,
                "methodLine": 113
              }
            ]
          },
          {
            "id": "F03-20:6",
            "label": "POST /api/v1/events/{eventId}/no-shows/{noShowId}/overturn — 확정 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "overturn",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/no-shows/{noShowId}/overturn",
                "targetLine": 129,
                "methodLine": 130
              }
            ]
          },
          {
            "id": "F03-20:7",
            "label": "POST /api/v1/events/{eventId}/no-shows/{noShowId}/appeal/reject — 소명 거절",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/capacity/controller/EventNoShowController.java",
                "controller": "EventNoShowController",
                "method": "rejectAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/no-shows/{noShowId}/appeal/reject",
                "targetLine": 148,
                "methodLine": 149
              }
            ]
          },
          {
            "id": "F03-20:8",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/no-show-refund — 사후 조정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "addNoShowRefund",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/no-show-refund",
                "targetLine": 77,
                "methodLine": 78
              }
            ]
          },
          {
            "id": "F03-20:9",
            "label": "GET /api/v1/events/{eventId}/applications/{applicationId}/no-show-refund — 권한 있는 조정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "getNoShowRefund",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/no-show-refund",
                "targetLine": 99,
                "methodLine": 100
              }
            ]
          },
          {
            "id": "F03-20:10",
            "label": "GET /api/v1/events/{eventId}/no-show-refund/me — 본인 조정 기록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "getMyNoShowAdjustment",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/no-show-refund/me",
                "targetLine": 113,
                "methodLine": 114
              }
            ]
          },
          {
            "id": "F03-20:11",
            "label": "GET /api/v1/events/{eventId}/no-show-refund/me/evidence/{fileId}/download-url — 본인 공개 자료",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "getMyNoShowAdjustmentEvidenceDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/no-show-refund/me/evidence/{fileId}/download-url",
                "targetLine": 125,
                "methodLine": 126
              }
            ]
          },
          {
            "id": "F03-20:12",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/refund-preview — 조정 상한 미리보기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "preview",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/refund-preview",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/event/attendee_no_show_appeal_entry_test.dart"
        ],
        "markerCandidateFiles": [
          "community_api/api-app/src/test/java/com/endside/community/event/service/EventChatRoomCommitTest.java",
          "community_app/test/presentation/event/event_message_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F04-01",
      "domain": "클럽",
      "name": "클럽 발견 & 탐색",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-01_club-discovery/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-01_club-discovery_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-01_club-discovery/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F04-01:1",
            "label": "GET /api/v1/clubs — 클럽 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getClubs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs",
                "targetLine": 96,
                "methodLine": 97
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/test/core/utils/club_category_mapper_test.dart",
          "community_app/test/widget/paged/club_list_load_more_failure_footer_test.dart",
          "community_app/test/widget/paged/load_more_failure_footer_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-02",
      "domain": "클럽",
      "name": "클럽 상세와 가입·탈퇴",
      "scenarioCount": 17,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-02_club-detail-join/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-02_club-detail-join_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 17
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-02_club-detail-join/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F04-02:1",
            "label": "GET /api/v1/clubs/{clubId} — 클럽 상세와 가입·탈퇴",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getClub",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}",
                "targetLine": 109,
                "methodLine": 110
              }
            ]
          },
          {
            "id": "F04-02:2",
            "label": "POST /api/v1/clubs/{clubId}/join — 클럽 상세와 가입·탈퇴",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "joinClub",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/join",
                "targetLine": 187,
                "methodLine": 188
              }
            ]
          },
          {
            "id": "F04-02:3",
            "label": "DELETE /api/v1/clubs/{clubId}/leave — 클럽 상세와 가입·탈퇴",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "leaveClub",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/leave",
                "targetLine": 206,
                "methodLine": 207
              }
            ]
          },
          {
            "id": "F04-02:4",
            "label": "GET /api/v1/clubs/{clubId}/fit-preview — 클럽 상세와 가입·탈퇴",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/connectivity/controller/ClubFitPreviewController.java",
                "controller": "ClubFitPreviewController",
                "method": "getFitPreview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fit-preview",
                "targetLine": 37,
                "methodLine": 38
              }
            ]
          },
          {
            "id": "F04-02:5",
            "label": "GET /api/v1/clubs/{clubId}/previews/events — 클럽 상세와 가입·탈퇴",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/preview/controller/PreviewController.java",
                "controller": "PreviewController",
                "method": "events",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/previews/events",
                "targetLine": 37,
                "methodLine": 38
              }
            ]
          },
          {
            "id": "F04-02:6",
            "label": "GET /api/v1/clubs/{clubId}/previews/members — 클럽 상세와 가입·탈퇴",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/preview/controller/PreviewController.java",
                "controller": "PreviewController",
                "method": "members",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/previews/members",
                "targetLine": 68,
                "methodLine": 69
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/domain/providers/club/club_join_reactivate_money_command_test.dart",
          "community_app/test/widget/club/club_detail_error_state_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p73_club_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-03",
      "domain": "클럽",
      "name": "클럽 생성·수정·폐쇄와 소유권 이전",
      "scenarioCount": 20,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-03_club-crud-transfer/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-03_club-crud-transfer_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 20
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-03_club-crud-transfer/backend.md",
        "total": 10,
        "verified": 10,
        "retired": 0,
        "entries": [
          {
            "id": "F04-03:1",
            "label": "POST /api/v1/clubs — 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "addClub",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs",
                "targetLine": 83,
                "methodLine": 84
              }
            ]
          },
          {
            "id": "F04-03:2",
            "label": "PATCH /api/v1/clubs/{clubId} — 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "modifyClub",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/clubs/{clubId}",
                "targetLine": 136,
                "methodLine": 137
              }
            ]
          },
          {
            "id": "F04-03:3",
            "label": "DELETE /api/v1/clubs/{clubId} — 폐쇄",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "deleteClub",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}",
                "targetLine": 150,
                "methodLine": 151
              }
            ]
          },
          {
            "id": "F04-03:4",
            "label": "POST /api/v1/clubs/{clubId}/transfer-ownership — 소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "transferOwnership",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/transfer-ownership",
                "targetLine": 303,
                "methodLine": 304
              }
            ]
          },
          {
            "id": "F04-03:5",
            "label": "GET /api/v1/clubs/ownership-transfers/me — 클럽 폐쇄·소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getMyOwnershipTransfers",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/ownership-transfers/me",
                "targetLine": 317,
                "methodLine": 318
              }
            ]
          },
          {
            "id": "F04-03:6",
            "label": "GET /api/v1/clubs/ownership-transfers/{transferId} — 클럽 폐쇄·소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getOwnershipTransfer",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/ownership-transfers/{transferId}",
                "targetLine": 331,
                "methodLine": 332
              }
            ]
          },
          {
            "id": "F04-03:7",
            "label": "POST /api/v1/clubs/ownership-transfers/{transferId}/accept — 클럽 폐쇄·소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "acceptOwnershipTransfer",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/ownership-transfers/{transferId}/accept",
                "targetLine": 346,
                "methodLine": 347
              }
            ]
          },
          {
            "id": "F04-03:8",
            "label": "POST /api/v1/clubs/ownership-transfers/{transferId}/decline — 클럽 폐쇄·소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "declineOwnershipTransfer",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/ownership-transfers/{transferId}/decline",
                "targetLine": 360,
                "methodLine": 361
              }
            ]
          },
          {
            "id": "F04-03:9",
            "label": "POST /api/v1/clubs/ownership-transfers/{transferId}/cancel — 클럽 폐쇄·소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "cancelOwnershipTransfer",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/ownership-transfers/{transferId}/cancel",
                "targetLine": 374,
                "methodLine": 375
              }
            ]
          },
          {
            "id": "F04-03:10",
            "label": "GET /api/v1/clubs/{clubId}/fund/debt — 클럽 폐쇄·소유권 이전",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getFundDebt",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fund/debt",
                "targetLine": 791,
                "methodLine": 792
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/test/audit/entry_paths_club_edit_test.dart",
          "community_app/test/audit/entry_paths_club_ownership_test.dart",
          "community_app/test/widget/club/club_form_restart_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-04",
      "domain": "클럽",
      "name": "회원 목록·역할·권한 위임과 강퇴",
      "scenarioCount": 17,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-04_member-management/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-04_member-management_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 17
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-04_member-management/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F04-04:1",
            "label": "GET /api/v1/clubs/{clubId}/members — 멤버 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getMembers",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/members",
                "targetLine": 226,
                "methodLine": 227
              }
            ]
          },
          {
            "id": "F04-04:2",
            "label": "POST /api/v1/clubs/{clubId}/members/{userId}/role — 역할 변경",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "changeRole",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/members/{userId}/role",
                "targetLine": 252,
                "methodLine": 253
              }
            ]
          },
          {
            "id": "F04-04:3",
            "label": "POST /api/v1/clubs/{clubId}/members/{userId}/kick",
            "status": "verified",
            "note": "옛 DELETE 강퇴는 제거됐다. 현재 POST 명령과 요청 고유키를 사용한다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "kickMember",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/members/{userId}/kick",
                "targetLine": 280,
                "methodLine": 281
              }
            ]
          },
          {
            "id": "F04-04:4",
            "label": "GET /api/v1/admin/clubs/{clubId}/members/permissions/admins — 회원 권한 위임",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubAdminMemberPermissionController.java",
                "controller": "ClubAdminMemberPermissionController",
                "method": "getAdmins",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/members/permissions/admins",
                "targetLine": 46,
                "methodLine": 47
              }
            ]
          },
          {
            "id": "F04-04:5",
            "label": "GET /api/v1/admin/clubs/{clubId}/members/permissions/{memberUserId} — 회원 권한 위임",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubAdminMemberPermissionController.java",
                "controller": "ClubAdminMemberPermissionController",
                "method": "getPermissionFlags",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/members/permissions/{memberUserId}",
                "targetLine": 60,
                "methodLine": 61
              }
            ]
          },
          {
            "id": "F04-04:6",
            "label": "PUT /api/v1/admin/clubs/{clubId}/members/permissions/{memberUserId} — 회원 권한 위임",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubAdminMemberPermissionController.java",
                "controller": "ClubAdminMemberPermissionController",
                "method": "modifyPermissionFlags",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/members/permissions/{memberUserId}",
                "targetLine": 75,
                "methodLine": 76
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 4,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/integration_test/seed_club_list_settings_surface_test.dart",
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/widget/club/club_permission_delegation_screen_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 4,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/integration_test/seed_club_list_settings_surface_test.dart",
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/scripts/e2e/run_p73_club_mutation_matrix.sh"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p73_club_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-05",
      "domain": "클럽",
      "name": "가입 신청 처리·초대 발송과 받은 초대",
      "scenarioCount": 18,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-05_waitlist-invitation/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-05_waitlist-invitation_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 18
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-05_waitlist-invitation/backend.md",
        "total": 10,
        "verified": 10,
        "retired": 0,
        "entries": [
          {
            "id": "F04-05:1",
            "label": "GET /api/v1/clubs/{clubId}/waitlist",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getWaitlist",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/waitlist",
                "targetLine": 440,
                "methodLine": 441
              }
            ]
          },
          {
            "id": "F04-05:2",
            "label": "POST /api/v1/clubs/{clubId}/waitlist/{waitId}/approve",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "approveApplication",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/waitlist/{waitId}/approve",
                "targetLine": 456,
                "methodLine": 457
              }
            ]
          },
          {
            "id": "F04-05:3",
            "label": "POST /api/v1/clubs/{clubId}/waitlist/{waitId}/reject",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "rejectApplication",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/waitlist/{waitId}/reject",
                "targetLine": 470,
                "methodLine": 471
              }
            ]
          },
          {
            "id": "F04-05:4",
            "label": "POST /api/v1/clubs/{clubId}/invitations",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "inviteMember",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/invitations",
                "targetLine": 486,
                "methodLine": 487
              }
            ]
          },
          {
            "id": "F04-05:5",
            "label": "POST /api/v1/clubs/{clubId}/invitations/{invitationId}/accept",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "acceptInvite",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/invitations/{invitationId}/accept",
                "targetLine": 500,
                "methodLine": 501
              }
            ]
          },
          {
            "id": "F04-05:6",
            "label": "POST /api/v1/clubs/{clubId}/invitations/{invitationId}/decline",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "declineInvite",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/invitations/{invitationId}/decline",
                "targetLine": 516,
                "methodLine": 517
              }
            ]
          },
          {
            "id": "F04-05:7",
            "label": "GET /api/v1/clubs/{clubId}/invite-candidates — 초대 후보/수신/취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getInviteCandidates",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/invite-candidates",
                "targetLine": 239,
                "methodLine": 240
              }
            ]
          },
          {
            "id": "F04-05:8",
            "label": "GET /api/v1/clubs/invitations/me — 초대 후보/수신/취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getMyInvitations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/invitations/me",
                "targetLine": 416,
                "methodLine": 417
              }
            ]
          },
          {
            "id": "F04-05:9",
            "label": "GET /api/v1/clubs/invitations/{invitationId} — 초대 후보/수신/취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getMyInvitation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/invitations/{invitationId}",
                "targetLine": 428,
                "methodLine": 429
              }
            ]
          },
          {
            "id": "F04-05:10",
            "label": "POST /api/v1/clubs/{clubId}/invitations/{invitationId}/cancel — 초대 후보/수신/취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "cancelInvitation",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/invitations/{invitationId}/cancel",
                "targetLine": 530,
                "methodLine": 531
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 6,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 6,
        "files": [
          "community_app/integration_test/seed_club_list_settings_surface_test.dart",
          "community_app/integration_test/seed_club_membership_controls_test.dart",
          "community_app/test/audit/entry_paths_club_invitation_received_test.dart",
          "community_app/test/domain/providers/club/club_invitation_money_refresh_test.dart",
          "community_app/test/widget/club/club_member_invitations_tab_test.dart",
          "community_app/test/widget/club/club_waitlist_paging_refusal_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_list_settings_surface_test.dart",
          "community_app/integration_test/seed_club_membership_controls_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-06",
      "domain": "클럽",
      "name": "클럽 차단·기간·해제 관리",
      "scenarioCount": 13,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-06_ban-management/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-06_ban-management_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 13
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-06_ban-management/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F04-06:1",
            "label": "POST /api/v1/clubs/{clubId}/members/{userId}/ban — 차단",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "banMember",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/members/{userId}/ban",
                "targetLine": 543,
                "methodLine": 544
              }
            ]
          },
          {
            "id": "F04-06:2",
            "label": "DELETE /api/v1/clubs/{clubId}/members/{userId}/ban — 차단 해제 (멤버 경로)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "unbanMember",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/members/{userId}/ban",
                "targetLine": 566,
                "methodLine": 567
              }
            ]
          },
          {
            "id": "F04-06:3",
            "label": "GET /api/v1/clubs/{clubId}/bans — 차단 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getBanList",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/bans",
                "targetLine": 582,
                "methodLine": 583
              }
            ]
          },
          {
            "id": "F04-06:4",
            "label": "DELETE /api/v1/clubs/{clubId}/bans/{userId} — 차단 해제 (전용 경로)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "unbanMemberByBanPath",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/bans/{userId}",
                "targetLine": 596,
                "methodLine": 597
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/test/presentation/club/ban_card_expiry_test.dart",
          "community_app/test/widget/club/my_clubs_and_bans_paging_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/presentation/club/club_membership_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-07",
      "domain": "클럽",
      "name": "내 클럽 목록과 회원 활동 통계",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-07_my-clubs-stats/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-07_my-clubs-stats_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-07_my-clubs-stats/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F04-07:1",
            "label": "GET /api/v1/clubs/me — 내 클럽 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getMyClubs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/me",
                "targetLine": 164,
                "methodLine": 165
              }
            ]
          },
          {
            "id": "F04-07:2",
            "label": "GET /api/v1/clubs/{clubId}/members/stats — 멤버 통계",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getMemberStats",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/members/stats",
                "targetLine": 612,
                "methodLine": 613
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/integration_test/seed_club_membership_controls_test.dart",
          "community_app/test/widget/club/my_clubs_and_bans_paging_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/presentation/club/club_membership_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/integration_test/seed_club_membership_controls_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F04-08",
      "domain": "클럽",
      "name": "게시판·게시글·예약·초안과 작성 글 모아 보기",
      "scenarioCount": 16,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-08_board-post-crud/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-08_board-post-crud_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 16
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-08_board-post-crud/backend.md",
        "total": 13,
        "verified": 13,
        "retired": 0,
        "entries": [
          {
            "id": "F04-08:1",
            "label": "GET /api/v1/clubs/{clubId}/boards — 게시판 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubBoardController.java",
                "controller": "ClubBoardController",
                "method": "getBoards",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/boards",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F04-08:2",
            "label": "POST /api/v1/clubs/{clubId}/boards — 게시판 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubBoardController.java",
                "controller": "ClubBoardController",
                "method": "addBoard",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/boards",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F04-08:3",
            "label": "PUT /api/v1/clubs/{clubId}/boards/{boardId} — 게시판 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubBoardController.java",
                "controller": "ClubBoardController",
                "method": "modifyBoard",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F04-08:4",
            "label": "DELETE /api/v1/clubs/{clubId}/boards/{boardId} — 게시판 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubBoardController.java",
                "controller": "ClubBoardController",
                "method": "deleteBoard",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}",
                "targetLine": 75,
                "methodLine": 76
              }
            ]
          },
          {
            "id": "F04-08:5",
            "label": "GET /api/v1/clubs/{clubId}/boards/{boardId}/posts — 글 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "getPosts",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts",
                "targetLine": 42,
                "methodLine": 43
              }
            ]
          },
          {
            "id": "F04-08:6",
            "label": "GET /api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId} — 글 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "getPost",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F04-08:7",
            "label": "POST /api/v1/clubs/{clubId}/boards/{boardId}/posts — 글 작성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "addPost",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts",
                "targetLine": 71,
                "methodLine": 72
              }
            ]
          },
          {
            "id": "F04-08:8",
            "label": "PUT /api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId} — 글 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "modifyPost",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}",
                "targetLine": 98,
                "methodLine": 99
              }
            ]
          },
          {
            "id": "F04-08:9",
            "label": "DELETE /api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId} — 글 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "deletePost",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}",
                "targetLine": 114,
                "methodLine": 115
              }
            ]
          },
          {
            "id": "F04-08:10",
            "label": "PATCH /api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}/pin — 고정 전환",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "togglePin",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}/pin",
                "targetLine": 129,
                "methodLine": 130
              }
            ]
          },
          {
            "id": "F04-08:11",
            "label": "POST /api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}/like — 좋아요",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "likePost",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}/like",
                "targetLine": 144,
                "methodLine": 145
              }
            ]
          },
          {
            "id": "F04-08:12",
            "label": "DELETE /api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}/like — 좋아요 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostController.java",
                "controller": "ClubPostController",
                "method": "unlikePost",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/boards/{boardId}/posts/{postId}/like",
                "targetLine": 159,
                "methodLine": 160
              }
            ]
          },
          {
            "id": "F04-08:13",
            "label": "GET /api/v1/users/{targetUserId}/club-posts — 프로필 작성 글",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/UserClubPostController.java",
                "controller": "UserClubPostController",
                "method": "getUserClubPosts",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{targetUserId}/club-posts",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 4,
        "files": [
          "community_app/integration_test/seed_club_authoring_gap_test.dart",
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/widget/club/post_draft_lifecycle_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 4,
        "files": [
          "community_app/integration_test/seed_club_authoring_gap_test.dart",
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/scripts/e2e/run_p73_club_mutation_matrix.sh"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p73_club_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-09",
      "domain": "클럽",
      "name": "게시글 댓글·답글·멘션과 대상 댓글 찾기",
      "scenarioCount": 16,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-09_post-comments/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-09_post-comments_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 16
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-09_post-comments/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F04-09:2",
            "label": "GET /api/v1/clubs/{clubId}/posts/{postId}/comments/page — 댓글 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostCommentController.java",
                "controller": "ClubPostCommentController",
                "method": "getCommentPage",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/posts/{postId}/comments/page",
                "targetLine": 36,
                "methodLine": 37
              }
            ]
          },
          {
            "id": "F04-09:3",
            "label": "POST /api/v1/clubs/{clubId}/posts/{postId}/comments — 댓글 작성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostCommentController.java",
                "controller": "ClubPostCommentController",
                "method": "addComment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/posts/{postId}/comments",
                "targetLine": 50,
                "methodLine": 51
              }
            ]
          },
          {
            "id": "F04-09:4",
            "label": "POST /api/v1/clubs/{clubId}/posts/{postId}/comments/{commentId}/replies — 답글 작성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostCommentController.java",
                "controller": "ClubPostCommentController",
                "method": "addReply",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/posts/{postId}/comments/{commentId}/replies",
                "targetLine": 65,
                "methodLine": 66
              }
            ]
          },
          {
            "id": "F04-09:5",
            "label": "PUT /api/v1/clubs/{clubId}/comments/{commentId} — 댓글 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostCommentController.java",
                "controller": "ClubPostCommentController",
                "method": "modifyComment",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/clubs/{clubId}/comments/{commentId}",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          },
          {
            "id": "F04-09:6",
            "label": "DELETE /api/v1/clubs/{clubId}/comments/{commentId} — 댓글 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPostCommentController.java",
                "controller": "ClubPostCommentController",
                "method": "deleteComment",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/comments/{commentId}",
                "targetLine": 96,
                "methodLine": 97
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/domain/providers/club/comment_paging_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p73_club_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-10",
      "domain": "클럽",
      "name": "공지 읽기·작성·수정과 예약 게시",
      "scenarioCount": 15,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-10_announcements/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-10_announcements_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 15
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-10_announcements/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F04-10:1",
            "label": "POST /api/v1/clubs/{clubId}/announcements — 공지 작성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "addAnnouncement",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/announcements",
                "targetLine": 627,
                "methodLine": 628
              }
            ]
          },
          {
            "id": "F04-10:2",
            "label": "GET /api/v1/clubs/{clubId}/announcements — 공지 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getAnnouncements",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/announcements",
                "targetLine": 641,
                "methodLine": 642
              }
            ]
          },
          {
            "id": "F04-10:3",
            "label": "DELETE /api/v1/clubs/{clubId}/announcements/{announcementId} — 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "deleteAnnouncement",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/announcements/{announcementId}",
                "targetLine": 670,
                "methodLine": 671
              }
            ]
          },
          {
            "id": "F04-10:4",
            "label": "PUT /api/v1/clubs/{clubId}/announcements/{announcementId} — 공지 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "modifyAnnouncement",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/clubs/{clubId}/announcements/{announcementId}",
                "targetLine": 654,
                "methodLine": 655
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 4,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/test/presentation/club/announcement_draft_test.dart",
          "community_app/test/widget/club/announcement_options_test.dart",
          "community_app/test/widget/club/announcement_recovery_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_community_moderation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-11",
      "domain": "클럽",
      "name": "클럽 사진첩·등록 복구·공개 범위·댓글",
      "scenarioCount": 20,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-11_photo-album/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-11_photo-album_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 20
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-11_photo-album/backend.md",
        "total": 14,
        "verified": 14,
        "retired": 0,
        "entries": [
          {
            "id": "F04-11:1",
            "label": "GET /clubs/{clubId}/photo-albums — 앨범 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "getAlbums",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums",
                "targetLine": 40,
                "methodLine": 41
              }
            ]
          },
          {
            "id": "F04-11:2",
            "label": "POST /clubs/{clubId}/photo-albums — 앨범 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "addAlbum",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums",
                "targetLine": 66,
                "methodLine": 67
              }
            ]
          },
          {
            "id": "F04-11:3",
            "label": "PUT /clubs/{clubId}/photo-albums/{albumId} — 앨범 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "modifyAlbum",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}",
                "targetLine": 80,
                "methodLine": 81
              }
            ]
          },
          {
            "id": "F04-11:4",
            "label": "DELETE /clubs/{clubId}/photo-albums/{albumId} — 앨범 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "deleteAlbum",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}",
                "targetLine": 95,
                "methodLine": 96
              }
            ]
          },
          {
            "id": "F04-11:5",
            "label": "GET /clubs/{clubId}/photo-albums/{albumId}/photos — 사진 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "getPhotos",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/photos",
                "targetLine": 109,
                "methodLine": 110
              }
            ]
          },
          {
            "id": "F04-11:6",
            "label": "POST /clubs/{clubId}/photo-albums/{albumId}/photos — 사진 메타 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "uploadPhoto",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/photos",
                "targetLine": 124,
                "methodLine": 125
              }
            ]
          },
          {
            "id": "F04-11:7",
            "label": "DELETE /clubs/{clubId}/photo-albums/{albumId}/photos/{photoId} — 사진 단건 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "deletePhoto",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/photos/{photoId}",
                "targetLine": 145,
                "methodLine": 146
              }
            ]
          },
          {
            "id": "F04-11:8",
            "label": "POST .../photos/batch-delete — 일괄 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "batchDeletePhotos",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/photos/batch-delete",
                "targetLine": 160,
                "methodLine": 161
              }
            ]
          },
          {
            "id": "F04-11:9",
            "label": "POST .../photos/batch-delete — 일괄 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "batchDeletePhotos",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/photos/batch-delete",
                "targetLine": 160,
                "methodLine": 161
              }
            ]
          },
          {
            "id": "F04-11:10",
            "label": "GET /api/v1/clubs/{clubId}/photo-albums/{albumId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumController.java",
                "controller": "ClubPhotoAlbumController",
                "method": "getAlbum",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}",
                "targetLine": 53,
                "methodLine": 54
              }
            ]
          },
          {
            "id": "F04-11:11",
            "label": "GET /api/v1/clubs/{clubId}/photo-albums/{albumId}/comments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumCommentController.java",
                "controller": "ClubPhotoAlbumCommentController",
                "method": "getComments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/comments",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          },
          {
            "id": "F04-11:12",
            "label": "POST /api/v1/clubs/{clubId}/photo-albums/{albumId}/comments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumCommentController.java",
                "controller": "ClubPhotoAlbumCommentController",
                "method": "addComment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/comments",
                "targetLine": 62,
                "methodLine": 63
              }
            ]
          },
          {
            "id": "F04-11:13",
            "label": "PUT /api/v1/clubs/{clubId}/photo-albums/{albumId}/comments/{commentId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumCommentController.java",
                "controller": "ClubPhotoAlbumCommentController",
                "method": "modifyComment",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/comments/{commentId}",
                "targetLine": 77,
                "methodLine": 78
              }
            ]
          },
          {
            "id": "F04-11:14",
            "label": "DELETE /api/v1/clubs/{clubId}/photo-albums/{albumId}/comments/{commentId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubPhotoAlbumCommentController.java",
                "controller": "ClubPhotoAlbumCommentController",
                "method": "deleteComment",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/photo-albums/{albumId}/comments/{commentId}",
                "targetLine": 93,
                "methodLine": 94
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 4,
        "files": [
          "community_app/integration_test/seed_club_authoring_gap_test.dart",
          "community_app/integration_test/seed_club_community_moderation_test.dart",
          "community_app/test/widget/club/photo_album_cover_recovery_test.dart",
          "community_app/test/widget/club/photo_album_paging_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_authoring_gap_test.dart",
          "community_app/integration_test/seed_club_community_moderation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 2,
      "pendingReview": 0
    },
    {
      "id": "F04-12",
      "domain": "클럽",
      "name": "클럽 모임·캘린더·통계·반복 초안",
      "scenarioCount": 20,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-12_club-events-calendar/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-12_club-events-calendar_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 20
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-12_club-events-calendar/backend.md",
        "total": 29,
        "verified": 29,
        "retired": 0,
        "entries": [
          {
            "id": "F04-12:1",
            "label": "POST /clubs/{clubId}/events — 클럽 이벤트 생성 (DRAFT)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "addClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          },
          {
            "id": "F04-12:2",
            "label": "POST .../events/{eventId}/publish — DRAFT → OPEN + 자동 참가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "publishClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/publish",
                "targetLine": 178,
                "methodLine": 179
              }
            ]
          },
          {
            "id": "F04-12:3",
            "label": "POST .../events/{eventId}/publish — DRAFT → OPEN + 자동 참가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "publishClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/publish",
                "targetLine": 178,
                "methodLine": 179
              }
            ]
          },
          {
            "id": "F04-12:4",
            "label": "POST .../events/{eventId}/cancel — OPEN → CANCELED + 환불",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "cancelClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/cancel",
                "targetLine": 213,
                "methodLine": 214
              }
            ]
          },
          {
            "id": "F04-12:5",
            "label": "POST .../events/{eventId}/cancel — OPEN → CANCELED + 환불",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "cancelClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/cancel",
                "targetLine": 213,
                "methodLine": 214
              }
            ]
          },
          {
            "id": "F04-12:6",
            "label": "PATCH .../events/{eventId} — 수정 (DRAFT 상태에서만)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "modifyClubEvent",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}",
                "targetLine": 136,
                "methodLine": 137
              }
            ]
          },
          {
            "id": "F04-12:7",
            "label": "PATCH .../events/{eventId} — 수정 (DRAFT 상태에서만)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "modifyClubEvent",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}",
                "targetLine": 136,
                "methodLine": 137
              }
            ]
          },
          {
            "id": "F04-12:8",
            "label": "DELETE .../events/{eventId} — 삭제 (DRAFT 상태에서만)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "deleteClubEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}",
                "targetLine": 160,
                "methodLine": 161
              }
            ]
          },
          {
            "id": "F04-12:9",
            "label": "DELETE .../events/{eventId} — 삭제 (DRAFT 상태에서만)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "deleteClubEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}",
                "targetLine": 160,
                "methodLine": 161
              }
            ]
          },
          {
            "id": "F04-12:10",
            "label": "GET .../events — 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events",
                "targetLine": 89,
                "methodLine": 90
              }
            ]
          },
          {
            "id": "F04-12:11",
            "label": "GET .../events — 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events",
                "targetLine": 89,
                "methodLine": 90
              }
            ]
          },
          {
            "id": "F04-12:12",
            "label": "GET .../events/upcoming",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getUpcomingClubEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/upcoming",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F04-12:13",
            "label": "GET .../events/upcoming",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getUpcomingClubEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/upcoming",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F04-12:14",
            "label": "GET .../events/{eventId} — 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}",
                "targetLine": 119,
                "methodLine": 120
              }
            ]
          },
          {
            "id": "F04-12:15",
            "label": "GET .../events/{eventId} — 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}",
                "targetLine": 119,
                "methodLine": 120
              }
            ]
          },
          {
            "id": "F04-12:16",
            "label": "POST .../attendees — 참가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "joinClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/attendees",
                "targetLine": 240,
                "methodLine": 241
              }
            ]
          },
          {
            "id": "F04-12:17",
            "label": "POST .../attendees — 참가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "joinClubEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/attendees",
                "targetLine": 240,
                "methodLine": 241
              }
            ]
          },
          {
            "id": "F04-12:18",
            "label": "DELETE .../attendees/me — 참가 취소 + 대기 승격",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "leaveClubEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/attendees/me",
                "targetLine": 267,
                "methodLine": 268
              }
            ]
          },
          {
            "id": "F04-12:19",
            "label": "DELETE .../attendees/me — 참가 취소 + 대기 승격",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "leaveClubEvent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/attendees/me",
                "targetLine": 267,
                "methodLine": 268
              }
            ]
          },
          {
            "id": "F04-12:20",
            "label": "GET .../attendees — 참가자 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEventAttendees",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/attendees",
                "targetLine": 300,
                "methodLine": 301
              }
            ]
          },
          {
            "id": "F04-12:21",
            "label": "GET .../attendees — 참가자 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEventAttendees",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/attendees",
                "targetLine": 300,
                "methodLine": 301
              }
            ]
          },
          {
            "id": "F04-12:22",
            "label": "GET .../events/calendar?year=&month=",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEventCalendar",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/calendar",
                "targetLine": 318,
                "methodLine": 319
              }
            ]
          },
          {
            "id": "F04-12:23",
            "label": "GET .../events/calendar?year=&month=",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEventCalendar",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/calendar",
                "targetLine": 318,
                "methodLine": 319
              }
            ]
          },
          {
            "id": "F04-12:24",
            "label": "GET .../events/statistics",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEventStatistics",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/statistics",
                "targetLine": 334,
                "methodLine": 335
              }
            ]
          },
          {
            "id": "F04-12:25",
            "label": "GET .../events/statistics",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getClubEventStatistics",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/statistics",
                "targetLine": 334,
                "methodLine": 335
              }
            ]
          },
          {
            "id": "F04-12:26",
            "label": "POST .../events/recurring — 반복 이벤트 일괄 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "addRecurringEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/recurring",
                "targetLine": 351,
                "methodLine": 352
              }
            ]
          },
          {
            "id": "F04-12:27",
            "label": "POST .../events/recurring — 반복 이벤트 일괄 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "addRecurringEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/recurring",
                "targetLine": 351,
                "methodLine": 352
              }
            ]
          },
          {
            "id": "F04-12:28",
            "label": "GET .../events/recurring — 템플릿 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getRecurringEventTemplates",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/recurring",
                "targetLine": 370,
                "methodLine": 371
              }
            ]
          },
          {
            "id": "F04-12:29",
            "label": "GET .../events/recurring — 템플릿 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubEventController.java",
                "controller": "ClubEventController",
                "method": "getRecurringEventTemplates",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/recurring",
                "targetLine": 370,
                "methodLine": 371
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_authoring_gap_test.dart",
          "community_app/integration_test/seed_club_calendar_event_surface_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_authoring_gap_test.dart",
          "community_app/integration_test/seed_club_calendar_event_surface_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-13",
      "domain": "클럽",
      "name": "클럽 기금 잔액·월별 기부 차트·거래 내역",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-13_fund-overview/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-13_fund-overview_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-13_fund-overview/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F04-13:1",
            "label": "GET /api/v1/clubs/{clubId}/fund — 기금 요약",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getFund",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fund",
                "targetLine": 750,
                "methodLine": 751
              }
            ]
          },
          {
            "id": "F04-13:2",
            "label": "GET /api/v1/clubs/{clubId}/fund/monthly-summary",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getFundMonthlySummary",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fund/monthly-summary",
                "targetLine": 762,
                "methodLine": 763
              }
            ]
          },
          {
            "id": "F04-13:3",
            "label": "GET /api/v1/clubs/{clubId}/fund/transactions",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getFundTransactions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fund/transactions",
                "targetLine": 775,
                "methodLine": 776
              }
            ]
          },
          {
            "id": "F04-13:4",
            "label": "GET /api/v1/clubs/{clubId}/fund/debt",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getFundDebt",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fund/debt",
                "targetLine": 791,
                "methodLine": 792
              }
            ]
          },
          {
            "id": "F04-13:5",
            "label": "POST /api/v1/clubs/{clubId}/fund/debt-repayment",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "repayFundDebt",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/fund/debt-repayment",
                "targetLine": 803,
                "methodLine": 804
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_finance_route_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/presentation/club/club_fund_guidance_card_test.dart",
          "community_app/test/presentation/money_wallet_unit_sites_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_finance_route_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-14",
      "domain": "클럽",
      "name": "클럽 기부·내역·취소·폐쇄 반환",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-14_donation/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-14_donation_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-14_donation/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F04-14:1",
            "label": "POST /clubs/{id}/donations — 기부",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "donate",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/donations",
                "targetLine": 686,
                "methodLine": 687
              }
            ]
          },
          {
            "id": "F04-14:2",
            "label": "GET /clubs/{id}/donations — 기부 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getDonations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/donations",
                "targetLine": 716,
                "methodLine": 717
              }
            ]
          },
          {
            "id": "F04-14:3",
            "label": "GET /clubs/{id}/donations/summary — 요약",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getDonationSummary",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/donations/summary",
                "targetLine": 704,
                "methodLine": 705
              }
            ]
          },
          {
            "id": "F04-14:4",
            "label": "POST /clubs/{id}/donations/{donationId}/cancel — 본인 기부 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "cancelDonation",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/donations/{donationId}/cancel",
                "targetLine": 729,
                "methodLine": 730
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_finance_route_test.dart",
          "community_app/integration_test/seed_club_subscription_donation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/presentation/club/donation_guidance_card_test.dart",
          "community_app/test/presentation/money_wallet_unit_sites_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_club_finance_route_test.dart",
          "community_app/integration_test/seed_club_subscription_donation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F04-15",
      "domain": "클럽",
      "name": "클럽 기금 출금 신청·예약·지급 상태",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-15_fund-withdrawal/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-15_fund-withdrawal_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-15_fund-withdrawal/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F04-15:1",
            "label": "POST /clubs/{id}/fund/withdraw — 인출 신청",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "requestWithdrawal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/fund/withdraw",
                "targetLine": 823,
                "methodLine": 824
              }
            ]
          },
          {
            "id": "F04-15:2",
            "label": "GET /clubs/{id}/fund/withdrawals — 인출 이력",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getWithdrawalHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/fund/withdrawals",
                "targetLine": 850,
                "methodLine": 851
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_finance_route_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/presentation/club/withdrawal_guidance_card_test.dart",
          "community_app/test/presentation/payment/money_copy_terms_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_finance_route_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-16",
      "domain": "클럽",
      "name": "클럽 운영 구독·갱신·해지·정지·환불",
      "scenarioCount": 18,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/04_club/F04-16_subscription/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-16_subscription_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 18
      },
      "trace": {
        "backendPath": "business_logic/units/04_club/F04-16_subscription/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F04-16:1",
            "label": "GET /clubs/{id}/subscription/plans — 플랜 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getSubscriptionPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/subscription/plans",
                "targetLine": 894,
                "methodLine": 895
              }
            ]
          },
          {
            "id": "F04-16:2",
            "label": "POST /clubs/{id}/subscription — 구독/갱신",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "subscribe",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/subscription",
                "targetLine": 922,
                "methodLine": 923
              }
            ]
          },
          {
            "id": "F04-16:3",
            "label": "GET /clubs/{id}/subscription — 상태 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getSubscription",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/subscription",
                "targetLine": 941,
                "methodLine": 942
              }
            ]
          },
          {
            "id": "F04-16:4",
            "label": "DELETE /clubs/{id}/subscription — 자동 갱신 취소 (해지 예약)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "cancelSubscription",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/clubs/{clubId}/subscription",
                "targetLine": 954,
                "methodLine": 955
              }
            ]
          },
          {
            "id": "F04-16:5",
            "label": "POST /clubs/{id}/subscription/reactivate — 재활성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "reactivateSubscription",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/subscription/reactivate",
                "targetLine": 968,
                "methodLine": 969
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_subscription_donation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart",
          "community_app/test/presentation/club/subscription_guidance_card_test.dart",
          "community_app/test/presentation/money_wallet_unit_sites_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_club_subscription_donation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_club_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-17",
      "domain": "클럽",
      "name": "구성인원 인구통계",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/04_club/F04-17_club-demographics_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-17_club-demographics_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F04-17:1",
            "label": "GET /api/v1/clubs/{clubId}/demographics — 구성 통계",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/ClubController.java",
                "controller": "ClubController",
                "method": "getClubDemographics",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/demographics",
                "targetLine": 123,
                "methodLine": 124
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F04-18",
      "domain": "클럽",
      "name": "클럽 회원 신뢰도 점수와 공개 범위",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/04_club/F04-18_club-reputation_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/04_club/F04-18_club-reputation_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F04-18:1",
            "label": "GET /api/v1/clubs/{clubId}/reputation/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/reputation/controller/ReputationScoreController.java",
                "controller": "ReputationScoreController",
                "method": "getMyReputation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/reputation/me",
                "targetLine": 37,
                "methodLine": 38
              }
            ]
          },
          {
            "id": "F04-18:2",
            "label": "GET /api/v1/clubs/{clubId}/reputation/members/{memberId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/reputation/controller/ReputationScoreController.java",
                "controller": "ReputationScoreController",
                "method": "getMemberReputation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/reputation/members/{memberId}",
                "targetLine": 50,
                "methodLine": 51
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/data/models/reputation/reputation_level_server_values_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F05-01",
      "domain": "검색",
      "name": "키워드 검색",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/05_search/F05-01_keyword-search/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/05_search/F05-01_keyword-search_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/05_search/F05-01_keyword-search/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F05-01:1",
            "label": "GET /api/v1/search",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "searchEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search",
                "targetLine": 53,
                "methodLine": 54
              }
            ]
          },
          {
            "id": "F05-01:2",
            "label": "GET /api/v1/search/clubs",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "searchClubs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/clubs",
                "targetLine": 67,
                "methodLine": 68
              }
            ]
          },
          {
            "id": "F05-01:3",
            "label": "GET /api/v1/search/plans",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "searchPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/plans",
                "targetLine": 81,
                "methodLine": 84
              }
            ]
          },
          {
            "id": "F05-01:4",
            "label": "GET /api/v1/search/people",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "searchPeople",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/people",
                "targetLine": 98,
                "methodLine": 99
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/test/domain/providers/search/search_clubs_refresh_after_close_test.dart",
          "community_app/test/widget/search/search_screen_first_search_test.dart",
          "community_app/test/widget/search/search_typed_tabs_keep_results_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/calendar/calendar_availability_guidance_cards_test.dart",
          "community_app/test/presentation/calendar/recurring_rule_load_and_copy_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F05-02",
      "domain": "검색",
      "name": "자동완성 서제스트",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/05_search/F05-02_autocomplete-suggest/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/05_search/F05-02_autocomplete-suggest_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/05_search/F05-02_autocomplete-suggest/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F05-02:1",
            "label": "GET /api/v1/search/suggest — 자동완성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "suggest",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/suggest",
                "targetLine": 128,
                "methodLine": 129
              }
            ]
          },
          {
            "id": "F05-02:2",
            "label": "GET /api/v1/search/trending",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/TrendingController.java",
                "controller": "TrendingController",
                "method": "getTrending",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/trending",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/unit/search_suggest_provider_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_search_suggestion_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_search_suggestion_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p66_search_suggestion_matrix.sh"
        ]
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F05-03",
      "domain": "검색",
      "name": "검색 필터 적용",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/05_search/F05-03_search-filter/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/05_search/F05-03_search-filter_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/05_search/F05-03_search-filter/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F05-03:1",
            "label": "GET /api/v1/search 의 필터 파라미터 (재정리)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "searchEvents",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search",
                "targetLine": 53,
                "methodLine": 54
              }
            ]
          },
          {
            "id": "F05-03:2",
            "label": "GET /api/v1/search/filter-hints — 지역 기반 필터 힌트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SearchController.java",
                "controller": "SearchController",
                "method": "getFilterHints",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/filter-hints",
                "targetLine": 117,
                "methodLine": 118
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/data/api/search_filter_contract_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F05-04",
      "domain": "검색",
      "name": "최근 검색어",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/05_search/F05-04_search-history/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/05_search/F05-04_search-history_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/05_search/F05-04_search-history/backend.md",
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/domain/providers/search/search_history_device_test.dart",
          "community_app/test/widget/search/search_screen_recent_keywords_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F05-05",
      "domain": "검색",
      "name": "저장된 검색",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/05_search/F05-05_saved-search/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/05_search/F05-05_saved-search_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/05_search/F05-05_saved-search/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F05-05:1",
            "label": "GET /api/v1/search/saved — 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SavedSearchController.java",
                "controller": "SavedSearchController",
                "method": "getSavedSearches",
                "httpMethod": "GET",
                "httpPath": "/api/v1/search/saved",
                "targetLine": 35,
                "methodLine": 36
              }
            ]
          },
          {
            "id": "F05-05:2",
            "label": "POST /api/v1/search/saved — 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SavedSearchController.java",
                "controller": "SavedSearchController",
                "method": "addSavedSearch",
                "httpMethod": "POST",
                "httpPath": "/api/v1/search/saved",
                "targetLine": 50,
                "methodLine": 51
              }
            ]
          },
          {
            "id": "F05-05:3",
            "label": "PUT /api/v1/search/saved/{savedSearchId} — 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SavedSearchController.java",
                "controller": "SavedSearchController",
                "method": "modifySavedSearch",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/search/saved/{savedSearchId}",
                "targetLine": 67,
                "methodLine": 68
              }
            ]
          },
          {
            "id": "F05-05:4",
            "label": "DELETE /api/v1/search/saved/{savedSearchId} — 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SavedSearchController.java",
                "controller": "SavedSearchController",
                "method": "deleteSavedSearch",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/search/saved/{savedSearchId}",
                "targetLine": 84,
                "methodLine": 85
              }
            ]
          },
          {
            "id": "F05-05:5",
            "label": "POST /api/v1/search/saved/{savedSearchId}/execute — 실행",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/search/controller/SavedSearchController.java",
                "controller": "SavedSearchController",
                "method": "executeSavedSearch",
                "httpMethod": "POST",
                "httpPath": "/api/v1/search/saved/{savedSearchId}/execute",
                "targetLine": 101,
                "methodLine": 102
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-01",
      "domain": "결제 & 지갑",
      "name": "지갑 메인 조회",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-01_wallet-main/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-01_wallet-main_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-01_wallet-main/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F06-01:1",
            "label": "GET /api/v1/wallet — 지갑 단건 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getWallet",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet",
                "targetLine": 76,
                "methodLine": 77
              }
            ]
          },
          {
            "id": "F06-01:2",
            "label": "GET /api/v1/wallet/transactions — 최근 거래 세 건",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getTransactions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/transactions",
                "targetLine": 198,
                "methodLine": 199
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/payment/wallet_balance_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-02",
      "domain": "결제 & 지갑",
      "name": "포인트 충전",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-02_point-charge/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-02_point-charge_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-02_point-charge/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F06-02:1",
            "label": "GET /api/v1/wallet/charge/presets — 프리셋 + 최근 금액",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/AutoChargeController.java",
                "controller": "AutoChargeController",
                "method": "getChargePresets",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/charge/presets",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F06-02:2",
            "label": "POST /api/v1/wallet/charge — 충전 시작",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "charge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/charge",
                "targetLine": 146,
                "methodLine": 147
              }
            ]
          },
          {
            "id": "F06-02:3",
            "label": "POST /api/v1/wallet/charge/client-confirm — 클라이언트 PG 승인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "clientConfirmCharge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/charge/client-confirm",
                "targetLine": 172,
                "methodLine": 173
              }
            ]
          },
          {
            "id": "F06-02:4",
            "label": "POST /api/v1/wallet/charge/confirm — PG Webhook 승인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "confirmCharge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/charge/confirm",
                "targetLine": 159,
                "methodLine": 160
              }
            ]
          },
          {
            "id": "F06-02:5",
            "label": "POST /api/v1/wallet/charge/cancel — 충전 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "cancelCharge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/charge/cancel",
                "targetLine": 185,
                "methodLine": 186
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/payment/charge_screen_confirm_pending_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/payment/point_charge_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-03",
      "domain": "결제 & 지갑",
      "name": "거래 내역 조회·필터·내보내기",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-03_transaction-history/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-03_transaction-history_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-03_transaction-history/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F06-03:1",
            "label": "GET /api/v1/wallet/transactions — 거래 내역 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getTransactions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/transactions",
                "targetLine": 198,
                "methodLine": 199
              }
            ]
          },
          {
            "id": "F06-03:2",
            "label": "GET /api/v1/wallet/transactions/{transactionId} — 거래 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getTransaction",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/transactions/{transactionId}",
                "targetLine": 211,
                "methodLine": 212
              }
            ]
          },
          {
            "id": "F06-03:3",
            "label": "GET /api/v1/wallet/transactions/export — CSV/TXT 내보내기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/TransactionExportController.java",
                "controller": "TransactionExportController",
                "method": "exportTransactions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/transactions/export",
                "targetLine": 35,
                "methodLine": 36
              }
            ]
          },
          {
            "id": "F06-03:4",
            "label": "POST /api/v1/wallet/charge/cancel — 상세 충전 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "cancelCharge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/charge/cancel",
                "targetLine": 185,
                "methodLine": 186
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/test/presentation/payment/transaction_charge_cancelled_detail_test.dart",
          "community_app/test/presentation/payment/transaction_export_test.dart",
          "community_app/test/presentation/payment/wallet_transaction_direction_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-04",
      "domain": "결제 & 지갑",
      "name": "결제 수단 관리",
      "scenarioCount": 9,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-04_payment-method/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-04_payment-method_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 9
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-04_payment-method/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F06-04:1",
            "label": "GET /api/v1/wallet/payment-methods — 결제수단 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/PaymentMethodController.java",
                "controller": "PaymentMethodController",
                "method": "getPaymentMethods",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/payment-methods",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F06-04:2",
            "label": "POST /api/v1/wallet/payment-methods — 결제수단 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/PaymentMethodController.java",
                "controller": "PaymentMethodController",
                "method": "addPaymentMethod",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/payment-methods",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F06-04:3",
            "label": "DELETE /api/v1/wallet/payment-methods/{paymentMethodId} — 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/PaymentMethodController.java",
                "controller": "PaymentMethodController",
                "method": "deletePaymentMethod",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/wallet/payment-methods/{paymentMethodId}",
                "targetLine": 67,
                "methodLine": 68
              }
            ]
          },
          {
            "id": "F06-04:4",
            "label": "PATCH /api/v1/wallet/payment-methods/{paymentMethodId}/default — 기본 전환",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/PaymentMethodController.java",
                "controller": "PaymentMethodController",
                "method": "setDefault",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/wallet/payment-methods/{paymentMethodId}/default",
                "targetLine": 80,
                "methodLine": 81
              }
            ]
          },
          {
            "id": "F06-04:5",
            "label": "POST /api/v1/wallet/payment-methods/billing-session — 카드 인증 세션",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/PaymentMethodController.java",
                "controller": "PaymentMethodController",
                "method": "addBillingSession",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/payment-methods/billing-session",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/payment/payment_method_money_gate_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-05",
      "domain": "결제 & 지갑",
      "name": "자동 충전 설정",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-05_auto-charge/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-05_auto-charge_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-05_auto-charge/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F06-05:1",
            "label": "GET /api/v1/wallet/auto-charge — 설정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/AutoChargeController.java",
                "controller": "AutoChargeController",
                "method": "getAutoChargeConfig",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/auto-charge",
                "targetLine": 44,
                "methodLine": 45
              }
            ]
          },
          {
            "id": "F06-05:2",
            "label": "PUT /api/v1/wallet/auto-charge — 설정 저장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/AutoChargeController.java",
                "controller": "AutoChargeController",
                "method": "modifyAutoChargeConfig",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/wallet/auto-charge",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F06-05:3",
            "label": "DELETE /api/v1/wallet/auto-charge — 비활성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/AutoChargeController.java",
                "controller": "AutoChargeController",
                "method": "disableAutoCharge",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/wallet/auto-charge",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/domain/providers/payment/auto_charge_provider_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/payment/auto_charge_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-06",
      "domain": "결제 & 지갑",
      "name": "포인트 결제·환불",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-06_point-pay-refund/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-06_point-pay-refund_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-06_point-pay-refund/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F06-06:1",
            "label": "POST /api/v1/events/{eventId}/prepayment/wallet — 참가비 지갑 결제",
            "status": "verified",
            "note": "2026-10-03 옛 지갑 결제·환불 API 제거 뒤의 연결 이관 기록이다. 현재 결제수단 사용 가능 여부는 공개 설정과 서버 수단 정책으로 판단하며 계좌이체 취소는 주최자 반환 대기와 구분한다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/prepayment/controller/EventPrepaymentController.java",
                "controller": "EventPrepaymentController",
                "method": "payByWallet",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayment/wallet",
                "targetLine": 166,
                "methodLine": 168
              }
            ]
          },
          {
            "id": "F06-06:2",
            "label": "DELETE /api/v1/events/{eventId}/apply — 본인 신청 취소와 결제 정리",
            "status": "verified",
            "note": "2026-10-03 옛 지갑 결제·환불 API 제거 뒤의 연결 이관 기록이다. 현재 결제수단 사용 가능 여부는 공개 설정과 서버 수단 정책으로 판단하며 계좌이체 취소는 주최자 반환 대기와 구분한다.",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/event/controller/EventController.java",
                "controller": "EventController",
                "method": "cancelApplication",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/apply",
                "targetLine": 518,
                "methodLine": 519
              }
            ]
          },
          {
            "id": "F06-06:3",
            "label": "GET /api/v1/wallet/refund/policy — 예전 고정 비율 안내",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getRefundPolicy",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/refund/policy",
                "targetLine": 223,
                "methodLine": 224
              }
            ]
          },
          {
            "id": "F06-06:4",
            "label": "GET /api/v1/refund-policy-templates — 활성 정책 카탈로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "getTemplates",
                "httpMethod": "GET",
                "httpPath": "/api/v1/refund-policy-templates",
                "targetLine": 49,
                "methodLine": 50
              }
            ]
          },
          {
            "id": "F06-06:5",
            "label": "POST /api/v1/events/{eventId}/applications/{applicationId}/refund-preview — 신청별 환불 예상액",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/refundpolicy/controller/RefundPolicyController.java",
                "controller": "RefundPolicyController",
                "method": "preview",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/applications/{applicationId}/refund-preview",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/widget/event/refund_policy_form_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/payment/transaction_history_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "partial",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-07",
      "domain": "결제 & 지갑",
      "name": "호스팅 티켓 구매",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-07_hosting-ticket/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-07_hosting-ticket_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-07_hosting-ticket/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F06-07:1",
            "label": "GET /api/v1/hosting-tickets — 보유 티켓 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/HostingTicketController.java",
                "controller": "HostingTicketController",
                "method": "getAvailableTickets",
                "httpMethod": "GET",
                "httpPath": "/api/v1/hosting-tickets",
                "targetLine": 36,
                "methodLine": 37
              }
            ]
          },
          {
            "id": "F06-07:2",
            "label": "POST /api/v1/hosting-tickets/purchase — 티켓 구매",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/HostingTicketController.java",
                "controller": "HostingTicketController",
                "method": "purchaseTicket",
                "httpMethod": "POST",
                "httpPath": "/api/v1/hosting-tickets/purchase",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          },
          {
            "id": "F06-07:3",
            "label": "POST /api/internal/hosting-tickets/{ticketId}/operator-refund — 운영자 연계 내부 환불 창구",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/HostingTicketInternalController.java",
                "controller": "HostingTicketInternalController",
                "method": "refundByOperator",
                "httpMethod": "POST",
                "httpPath": "/api/internal/hosting-tickets/{ticketId}/operator-refund",
                "targetLine": 39,
                "methodLine": 40
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 4,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/unit/withdrawal_and_ticket_request_key_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/payment/hosting_ticket_guidance_card_test.dart",
          "community_app/test/presentation/payment/money_copy_terms_test.dart",
          "community_app/test/tool/copy_words_guard_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-08",
      "domain": "결제 & 지갑",
      "name": "개인 구독 관리",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-08_personal-subscription/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-08_personal-subscription_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-08_personal-subscription/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F06-08:1",
            "label": "GET /api/v1/subscriptions/plans — 플랜 카탈로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SubscriptionController.java",
                "controller": "SubscriptionController",
                "method": "getPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/subscriptions/plans",
                "targetLine": 38,
                "methodLine": 39
              }
            ]
          },
          {
            "id": "F06-08:2",
            "label": "GET /api/v1/subscriptions/me — 내 구독 단건",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SubscriptionController.java",
                "controller": "SubscriptionController",
                "method": "getMySubscription",
                "httpMethod": "GET",
                "httpPath": "/api/v1/subscriptions/me",
                "targetLine": 58,
                "methodLine": 61
              }
            ]
          },
          {
            "id": "F06-08:3",
            "label": "POST /api/v1/subscriptions/subscribe — 구독 시작",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SubscriptionController.java",
                "controller": "SubscriptionController",
                "method": "subscribe",
                "httpMethod": "POST",
                "httpPath": "/api/v1/subscriptions/subscribe",
                "targetLine": 71,
                "methodLine": 72
              }
            ]
          },
          {
            "id": "F06-08:4",
            "label": "POST /api/v1/subscriptions/cancel — 자동갱신 해제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SubscriptionController.java",
                "controller": "SubscriptionController",
                "method": "cancelAutoRenew",
                "httpMethod": "POST",
                "httpPath": "/api/v1/subscriptions/cancel",
                "targetLine": 84,
                "methodLine": 87
              }
            ]
          },
          {
            "id": "F06-08:5",
            "label": "POST /api/v1/subscriptions/reactivate — 재활성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SubscriptionController.java",
                "controller": "SubscriptionController",
                "method": "reactivate",
                "httpMethod": "POST",
                "httpPath": "/api/v1/subscriptions/reactivate",
                "targetLine": 97,
                "methodLine": 98
              }
            ]
          },
          {
            "id": "F06-08:6",
            "label": "GET /api/v1/subscriptions/benefits — 혜택 카탈로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SubscriptionController.java",
                "controller": "SubscriptionController",
                "method": "getBenefits",
                "httpMethod": "GET",
                "httpPath": "/api/v1/subscriptions/benefits",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/payment/personal_subscription_provider_test.dart",
          "community_app/test/payment/personal_subscription_server_judgement_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_subscription_mutation_test.dart",
          "community_app/test/presentation/payment/money_copy_terms_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_subscription_mutation_test.dart"
        ]
      },
      "evidenceStage": 2,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-09",
      "domain": "결제 & 지갑",
      "name": "수익 대시보드 조회",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-09_earnings-dashboard/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-09_earnings-dashboard_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-09_earnings-dashboard/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F06-09:1",
            "label": "GET /api/v1/wallet/earnings/dashboard — 수익 대시보드",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getEarningsDashboard",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/earnings/dashboard",
                "targetLine": 233,
                "methodLine": 234
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/payment/earnings_event_list_widget_test.dart",
          "community_app/test/widget_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/payment/earnings_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F06-10",
      "domain": "결제 & 지갑",
      "name": "정산 조회·요약·이의 제기",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/06_payment/F06-10_settlement-appeal/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/06_payment/F06-10_settlement-appeal_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/06_payment/F06-10_settlement-appeal/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F06-10:1",
            "label": "GET /api/v1/wallet/settlements — 내 정산 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getMySettlements",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/settlements",
                "targetLine": 245,
                "methodLine": 246
              }
            ]
          },
          {
            "id": "F06-10:2",
            "label": "GET /api/v1/wallet/settlements/summary — 합계/건수",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getMySettlementSummary",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/settlements/summary",
                "targetLine": 258,
                "methodLine": 259
              }
            ]
          },
          {
            "id": "F06-10:3",
            "label": "GET /api/v1/wallet/settlements/{settlementId} — 단건 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getSettlementDetail",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/settlements/{settlementId}",
                "targetLine": 269,
                "methodLine": 270
              }
            ]
          },
          {
            "id": "F06-10:4",
            "label": "POST /api/v1/wallet/settlements/{settlementId}/appeal — 이의 제기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SettlementAppealController.java",
                "controller": "SettlementAppealController",
                "method": "addAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/wallet/settlements/{settlementId}/appeal",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F06-10:5",
            "label": "GET /api/v1/wallet/settlements/{settlementId}/appeal — 이의 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/SettlementAppealController.java",
                "controller": "SettlementAppealController",
                "method": "getAppeal",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/settlements/{settlementId}/appeal",
                "targetLine": 72,
                "methodLine": 73
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/payment/settlement_time_filter_test.dart",
          "community_app/test/widget/payment/settlement_appeal_wait_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/meeting_settlement/bank_account_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F07-01",
      "domain": "모임 정산",
      "name": "정산 초안·첫 비용 저장·복사·계산 결과 가져오기",
      "scenarioCount": 15,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-01_create-settlement/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-01_create-settlement_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 15
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-01_create-settlement/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F07-01:1",
            "label": "POST /api/v1/events/{eventId}/settlement — 정산 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "addSettlement",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement",
                "targetLine": 115,
                "methodLine": 116
              }
            ]
          },
          {
            "id": "F07-01:2",
            "label": "POST /api/v1/events/{eventId}/settlement/clone — 과거 정산 복제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "cloneSettlement",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/clone",
                "targetLine": 146,
                "methodLine": 147
              }
            ]
          },
          {
            "id": "F07-01:3",
            "label": "GET /api/v1/events/{eventId}/settlement/participant-suggestions — 참여자 추천",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getParticipantSuggestions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/participant-suggestions",
                "targetLine": 247,
                "methodLine": 248
              }
            ]
          },
          {
            "id": "F07-01:4",
            "label": "POST /api/v1/events/{eventId}/settlement/draft/import-calculation — 계산 결과를 초안으로 가져오기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "importDraftCalculation",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/draft/import-calculation",
                "targetLine": 313,
                "methodLine": 314
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 4,
        "files": [
          "community_api/domain/src/test/java/com/endside/community/payment/meeting/service/MeetingSettlementServiceTest.java",
          "community_api/domain/src/test/java/com/endside/community/payment/service/SettlementServiceTest.java",
          "community_app/test/meeting_settlement/settlement_first_expense_provider_test.dart",
          "community_app/test/presentation/meeting_settlement/clone_settlement_sheet_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F07-02",
      "domain": "모임 정산",
      "name": "정산 항목·배분 편집·영수증·최근 항목",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-02_settlement-items/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-02_settlement-items_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-02_settlement-items/backend.md",
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F07-02:1",
            "label": "POST /api/v1/events/{eventId}/settlement/draft/items — 항목 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "addDraftItem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/draft/items",
                "targetLine": 290,
                "methodLine": 291
              }
            ]
          },
          {
            "id": "F07-02:2",
            "label": "PUT /api/v1/events/{eventId}/settlement/items/{itemId} — 항목 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "modifyItem",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/events/{eventId}/settlement/items/{itemId}",
                "targetLine": 366,
                "methodLine": 367
              }
            ]
          },
          {
            "id": "F07-02:3",
            "label": "DELETE /api/v1/events/{eventId}/settlement/items/{itemId} — 항목 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "deleteItem",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/settlement/items/{itemId}",
                "targetLine": 381,
                "methodLine": 382
              }
            ]
          },
          {
            "id": "F07-02:4",
            "label": "GET /api/v1/users/me/settlement-items/recent — 최근 항목 자동완성 (E-01 옵션 D)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/RecentSettlementItemController.java",
                "controller": "RecentSettlementItemController",
                "method": "getRecentSettlementItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/settlement-items/recent",
                "targetLine": 44,
                "methodLine": 45
              }
            ]
          },
          {
            "id": "F07-02:5",
            "label": "GET /api/v1/events/{eventId}/settlement/items — 항목 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/items",
                "targetLine": 336,
                "methodLine": 337
              }
            ]
          },
          {
            "id": "F07-02:6",
            "label": "GET /api/v1/events/{eventId}/settlement/items/{itemId}/allocation — 기존 배분",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getItemAllocation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/items/{itemId}/allocation",
                "targetLine": 353,
                "methodLine": 354
              }
            ]
          },
          {
            "id": "F07-02:7",
            "label": "POST /api/v1/meeting-settlement/calculator/preview — 분담 미리보기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementCalculatorController.java",
                "controller": "MeetingSettlementCalculatorController",
                "method": "preview",
                "httpMethod": "POST",
                "httpPath": "/api/v1/meeting-settlement/calculator/preview",
                "targetLine": 31,
                "methodLine": 32
              }
            ]
          },
          {
            "id": "F07-02:8",
            "label": "GET /api/v1/events/{eventId}/settlement/receipts/{fileId}/download-url — 정산 영수증 주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getReceiptDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/receipts/{fileId}/download-url",
                "targetLine": 131,
                "methodLine": 132
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 4,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 4,
        "files": [
          "community_api/domain/src/test/java/com/endside/community/payment/meeting/service/MeetingSettlementItemServiceTest.java",
          "community_app/test/meeting_settlement/settlement_items_server_only_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_item_form_allocation_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_item_receipt_upload_save_lock_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F07-03",
      "domain": "모임 정산",
      "name": "금액 검토·정산 요청·취소와 반환",
      "scenarioCount": 16,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-03_activate-cancel/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-03_activate-cancel_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 16
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-03_activate-cancel/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F07-03:1",
            "label": "PATCH /api/v1/events/{eventId}/settlement/{settlementId}/activate — 정산 활성화",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "activateSettlement",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/{settlementId}/activate",
                "targetLine": 187,
                "methodLine": 188
              }
            ]
          },
          {
            "id": "F07-03:2",
            "label": "PATCH /api/v1/events/{eventId}/settlement/{settlementId}/cancel — 정산 취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "cancelSettlement",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/{settlementId}/cancel",
                "targetLine": 221,
                "methodLine": 222
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/meeting_settlement/settlement_cancel_provider_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_review_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F07-04",
      "domain": "모임 정산",
      "name": "정산 현황·금액 요약·영수증 열람",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-04_status-summary-receipt/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-04_status-summary-receipt_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-04_status-summary-receipt/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F07-04:1",
            "label": "GET /api/v1/events/{eventId}/settlement — 정산 본체 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getSettlement",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement",
                "targetLine": 161,
                "methodLine": 162
              }
            ]
          },
          {
            "id": "F07-04:2",
            "label": "GET /api/v1/events/{eventId}/settlement/summary — 정산 요약 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getSettlementSummary",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/summary",
                "targetLine": 275,
                "methodLine": 276
              }
            ]
          },
          {
            "id": "F07-04:3",
            "label": "GET /api/v1/events/{eventId}/settlement/receipts/{fileId}/download-url — 영수증 presigned URL",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getReceiptDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/receipts/{fileId}/download-url",
                "targetLine": 131,
                "methodLine": 132
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/test/core/router/settlement_read_route_gate_test.dart",
          "community_app/test/data/models/common/ability_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_connected_readability_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F07-05",
      "domain": "모임 정산",
      "name": "항목별 분담·송금 납부·송금 신고·포인트 반환",
      "scenarioCount": 17,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-05_pay-share/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-05_pay-share_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 17
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-05_pay-share/backend.md",
        "total": 14,
        "verified": 14,
        "retired": 0,
        "entries": [
          {
            "id": "F07-05:1",
            "label": "GET .../settlement/my-shares — 본인 분담 리스트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getMyShares",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/my-shares",
                "targetLine": 261,
                "methodLine": 262
              }
            ]
          },
          {
            "id": "F07-05:2",
            "label": "GET .../settlement/transfers/me — 본인 이체 리스트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getMyTransfers",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/me",
                "targetLine": 606,
                "methodLine": 607
              }
            ]
          },
          {
            "id": "F07-05:3",
            "label": "분담 포인트 납부 — 실제 낼 사람",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "payShare",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/shares/{shareId}/pay",
                "targetLine": 416,
                "methodLine": 417
              }
            ]
          },
          {
            "id": "F07-05:4",
            "label": "분담 계좌 입금 확인 — 수취자 또는 정산 생성자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "confirmBankTransfer",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/shares/{shareId}/confirm",
                "targetLine": 438,
                "methodLine": 439
              }
            ]
          },
          {
            "id": "F07-05:5",
            "label": "송금 전액 포인트 납부 — 보내는 사람",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "payTransferByPoint",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/pay",
                "targetLine": 637,
                "methodLine": 638
              }
            ]
          },
          {
            "id": "F07-05:6",
            "label": "송금 혼합 납부 — 보내는 사람",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "payTransferMixed",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/pay-mixed",
                "targetLine": 787,
                "methodLine": 788
              }
            ]
          },
          {
            "id": "F07-05:7",
            "label": "직접 반환 대기 포인트 반환 — 받는 사람",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "selfRefundTransfer",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/self-refund",
                "targetLine": 876,
                "methodLine": 877
              }
            ]
          },
          {
            "id": "F07-05:8",
            "label": "혼합 은행분 수취 확인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "confirmTransferBankPortion",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/confirm-bank-portion",
                "targetLine": 845,
                "methodLine": 846
              }
            ]
          },
          {
            "id": "F07-05:9",
            "label": "분담 실제 수취인 계좌",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getShareRecipientAccount",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/shares/{shareId}/recipient-account",
                "targetLine": 482,
                "methodLine": 483
              }
            ]
          },
          {
            "id": "F07-05:10",
            "label": "송금 수취인 계좌",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getTransferRecipientAccount",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/recipient-account",
                "targetLine": 493,
                "methodLine": 494
              }
            ]
          },
          {
            "id": "F07-05:11",
            "label": "분담 송금 신고",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "reportShareBankSent",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/shares/{shareId}/bank-sent",
                "targetLine": 504,
                "methodLine": 505
              }
            ]
          },
          {
            "id": "F07-05:12",
            "label": "분담 신고 철회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "withdrawShareBankSent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/settlement/shares/{shareId}/bank-sent",
                "targetLine": 516,
                "methodLine": 517
              }
            ]
          },
          {
            "id": "F07-05:13",
            "label": "송금 신고",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "reportTransferBankSent",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/bank-sent",
                "targetLine": 529,
                "methodLine": 530
              }
            ]
          },
          {
            "id": "F07-05:14",
            "label": "송금 신고 철회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "withdrawTransferBankSent",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/bank-sent",
                "targetLine": 543,
                "methodLine": 544
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 3,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 3,
        "files": [
          "community_app/test/meeting_settlement/transfer_actions_provider_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_mixed_payment_navigation_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_share_direction_display_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F07-06",
      "domain": "모임 정산",
      "name": "수취 확인·일괄 확인·만료·재요청·손실 정리",
      "scenarioCount": 16,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-06_host-confirm-transfers/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-06_host-confirm-transfers_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 16
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-06_host-confirm-transfers/backend.md",
        "total": 7,
        "verified": 7,
        "retired": 0,
        "entries": [
          {
            "id": "F07-06:1",
            "label": "GET .../settlement/transfers — 전체 이체 리스트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getTransfers",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers",
                "targetLine": 586,
                "methodLine": 587
              }
            ]
          },
          {
            "id": "F07-06:2",
            "label": "분담 은행 수취 확인 — 실제 수취자 또는 생성자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "confirmBankTransfer",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/shares/{shareId}/confirm",
                "targetLine": 438,
                "methodLine": 439
              }
            ]
          },
          {
            "id": "F07-06:3",
            "label": "송금 은행 수취 확인 — 수취자 또는 생성자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "confirmTransferBankTransfer",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/confirm",
                "targetLine": 659,
                "methodLine": 660
              }
            ]
          },
          {
            "id": "F07-06:4",
            "label": "일괄 수취 확인 — 창구 관리 자격과 건별 확인 자격",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "bulkConfirmTransfers",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/bulk-confirm",
                "targetLine": 690,
                "methodLine": 691
              }
            ]
          },
          {
            "id": "F07-06:5",
            "label": "만료 송금 재요청 — 정산 생성자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "reissueTransfer",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/reissue",
                "targetLine": 674,
                "methodLine": 675
              }
            ]
          },
          {
            "id": "F07-06:6",
            "label": "만료 송금 포기 — 정산 생성자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "writeoffTransfer",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/writeoff",
                "targetLine": 914,
                "methodLine": 915
              }
            ]
          },
          {
            "id": "F07-06:7",
            "label": "혼합 은행분 확인 — 수취자 또는 정산 생성자",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "confirmTransferBankPortion",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/transfers/{transferId}/confirm-bank-portion",
                "targetLine": 845,
                "methodLine": 846
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/meeting_settlement/transfer_actions_provider_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/data/models/support/user_guide_purpose_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_items_guidance_card_test.dart",
          "community_app/test/presentation/meeting_settlement/settlement_status_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F07-07",
      "domain": "모임 정산",
      "name": "다시 알림·마감 연장·알림 기록",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-07_remind-extend/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-07_remind-extend_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-07_remind-extend/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F07-07:1",
            "label": "POST /api/v1/events/{eventId}/settlement/remind — 미납자 리마인드",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "remindUnpaid",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/remind",
                "targetLine": 931,
                "methodLine": 932
              }
            ]
          },
          {
            "id": "F07-07:2",
            "label": "PATCH /api/v1/events/{eventId}/settlement/extend-deadline — 마감 연장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "extendDeadline",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/extend-deadline",
                "targetLine": 945,
                "methodLine": 946
              }
            ]
          },
          {
            "id": "F07-07:3",
            "label": "GET /api/v1/events/{eventId}/settlement/remind-history — 리마인드 이력",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getRemindHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/remind-history",
                "targetLine": 958,
                "methodLine": 959
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/meeting_settlement/settlement_notice_message_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 2,
      "pendingReview": 0
    },
    {
      "id": "F07-08",
      "domain": "모임 정산",
      "name": "정산 이의제기·처리·변경 기록",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-08_appeal-audit/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-08_appeal-audit_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-08_appeal-audit/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F07-08:1",
            "label": "POST /api/v1/events/{eventId}/settlement/appeals — 이의 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "addAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/settlement/appeals",
                "targetLine": 706,
                "methodLine": 707
              }
            ]
          },
          {
            "id": "F07-08:2",
            "label": "GET /api/v1/events/{eventId}/settlement/appeals — 이의 리스트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getAppeals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/appeals",
                "targetLine": 728,
                "methodLine": 729
              }
            ]
          },
          {
            "id": "F07-08:3",
            "label": "PATCH /api/v1/events/{eventId}/settlement/appeals/{appealId}/resolve — 이의 처리 (호스트)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "resolveAppeal",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/settlement/appeals/{appealId}/resolve",
                "targetLine": 744,
                "methodLine": 745
              }
            ]
          },
          {
            "id": "F07-08:4",
            "label": "GET /api/v1/events/{eventId}/settlement/audit-log — 감사 로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementController.java",
                "controller": "MeetingSettlementController",
                "method": "getAuditLog",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/settlement/audit-log",
                "targetLine": 771,
                "methodLine": 772
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F07-09",
      "domain": "모임 정산",
      "name": "출시 제한 중인 정산 선입금·환불 규정",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-09_prepayment-refund/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-09_prepayment-refund_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-09_prepayment-refund/backend.md",
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F07-09:1",
            "label": "GET /api/v1/events/{eventId}/prepayments — 선입금 리스트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "getPrepayments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayments",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F07-09:2",
            "label": "POST /api/v1/events/{eventId}/prepayments/pay — 선입금 결제 (참가자)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "payPrepayment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayments/pay",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F07-09:3",
            "label": "PATCH /api/v1/events/{eventId}/prepayments/{prepaymentId}/confirm — BANK 수동 확인 (호스트)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "confirmBankPrepayment",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/prepayments/{prepaymentId}/confirm",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          },
          {
            "id": "F07-09:4",
            "label": "POST /api/v1/events/{eventId}/prepayments/{prepaymentId}/refund — 환불 (참가자 본인)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "refundPrepayment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayments/{prepaymentId}/refund",
                "targetLine": 95,
                "methodLine": 96
              }
            ]
          },
          {
            "id": "F07-09:5",
            "label": "GET /api/v1/events/{eventId}/prepayments/refund-rules — 환불 규정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "getRefundRules",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/prepayments/refund-rules",
                "targetLine": 158,
                "methodLine": 159
              }
            ]
          },
          {
            "id": "F07-09:6",
            "label": "POST /api/v1/events/{eventId}/prepayments/refund-rules — 환불 규정 저장 (호스트)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "saveRefundRules",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/prepayments/refund-rules",
                "targetLine": 171,
                "methodLine": 172
              }
            ]
          },
          {
            "id": "F07-09:8",
            "label": "PATCH /api/v1/events/{eventId}/prepayments/{prepaymentId}/bank-refund/returned — 출시 제한 중인 은행 반환 처리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "markBankRefundReturned",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/prepayments/{prepaymentId}/bank-refund/returned",
                "targetLine": 114,
                "methodLine": 115
              }
            ]
          },
          {
            "id": "F07-09:9",
            "label": "PATCH /api/v1/events/{eventId}/prepayments/{prepaymentId}/bank-refund/not-received — 출시 제한 중인 은행 반환 처리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingPrepaymentController.java",
                "controller": "MeetingPrepaymentController",
                "method": "closeBankRefundNotReceived",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/events/{eventId}/prepayments/{prepaymentId}/bank-refund/not-received",
                "targetLine": 129,
                "methodLine": 130
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/meeting_settlement/refund_rules_guidance_card_test.dart",
          "community_app/test/presentation/money_wallet_unit_sites_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F07-10",
      "domain": "모임 정산",
      "name": "정산 계좌·내 정산·호스트 평판",
      "scenarioCount": 18,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/07_meeting_settlement/F07-10_account-history-reputation/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/07_meeting_settlement/F07-10_account-history-reputation_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 18
      },
      "trace": {
        "backendPath": "business_logic/units/07_meeting_settlement/F07-10_account-history-reputation/backend.md",
        "total": 14,
        "verified": 14,
        "retired": 0,
        "entries": [
          {
            "id": "F07-10:1",
            "label": "GET /api/v1/users/me/bank-accounts — 본인 계좌 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "getAccounts",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/bank-accounts",
                "targetLine": 37,
                "methodLine": 38
              }
            ]
          },
          {
            "id": "F07-10:2",
            "label": "POST /api/v1/users/me/bank-accounts — 계좌 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "addAccount",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/bank-accounts",
                "targetLine": 49,
                "methodLine": 50
              }
            ]
          },
          {
            "id": "F07-10:3",
            "label": "PUT /api/v1/users/me/bank-accounts/{bankAccountId} — 계좌 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "modifyAccount",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/bank-accounts/{bankAccountId}",
                "targetLine": 70,
                "methodLine": 71
              }
            ]
          },
          {
            "id": "F07-10:4",
            "label": "DELETE /api/v1/users/me/bank-accounts/{bankAccountId} — 계좌 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "deleteAccount",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/users/me/bank-accounts/{bankAccountId}",
                "targetLine": 83,
                "methodLine": 84
              }
            ]
          },
          {
            "id": "F07-10:5",
            "label": "PATCH /api/v1/users/me/bank-accounts/{bankAccountId}/default — 기본 계좌 지정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "setDefault",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/users/me/bank-accounts/{bankAccountId}/default",
                "targetLine": 96,
                "methodLine": 97
              }
            ]
          },
          {
            "id": "F07-10:6",
            "label": "POST /api/v1/users/me/bank-accounts/{bankAccountId}/verification — 소액 확인 시작",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "startVerification",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/bank-accounts/{bankAccountId}/verification",
                "targetLine": 108,
                "methodLine": 109
              }
            ]
          },
          {
            "id": "F07-10:7",
            "label": "POST /api/v1/users/me/bank-accounts/{bankAccountId}/verification/confirm — 소액 확인 코드 제출",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/SettlementBankAccountController.java",
                "controller": "SettlementBankAccountController",
                "method": "confirmVerification",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/bank-accounts/{bankAccountId}/verification/confirm",
                "targetLine": 120,
                "methodLine": 121
              }
            ]
          },
          {
            "id": "F07-10:8",
            "label": "GET /api/v1/users/me/meeting-settlements/entries — 개인 내역 검색",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementEntryController.java",
                "controller": "MeetingSettlementEntryController",
                "method": "entries",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/meeting-settlements/entries",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F07-10:9",
            "label": "GET /api/v1/users/me/meeting-settlements/entries/summary — 본인 전체 요약",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementEntryController.java",
                "controller": "MeetingSettlementEntryController",
                "method": "summary",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/meeting-settlements/entries/summary",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          },
          {
            "id": "F07-10:10",
            "label": "GET /api/v1/users/me/meeting-settlements/entries/{sourceType}/{sourceId} — 원본 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementEntryController.java",
                "controller": "MeetingSettlementEntryController",
                "method": "detail",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/meeting-settlements/entries/{sourceType}/{sourceId}",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F07-10:11",
            "label": "GET /api/v1/users/me/meeting-settlements — 이전 참여 이력",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementHistoryController.java",
                "controller": "MeetingSettlementHistoryController",
                "method": "getMyHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/meeting-settlements",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F07-10:12",
            "label": "GET /api/v1/users/me/meeting-settlements/monthly-summary — 이전 월별 요약",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/MeetingSettlementHistoryController.java",
                "controller": "MeetingSettlementHistoryController",
                "method": "getMonthlySummary",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/meeting-settlements/monthly-summary",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F07-10:13",
            "label": "GET /api/v1/users/{userId}/meeting-settlement-reputation — 호스트 평판",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/meeting/controller/HostSettlementReputationController.java",
                "controller": "HostSettlementReputationController",
                "method": "getReputation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{userId}/meeting-settlement-reputation",
                "targetLine": 31,
                "methodLine": 32
              }
            ]
          },
          {
            "id": "F07-10:14",
            "label": "GET /api/v1/wallet/meeting-settlements — 모임별 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/payment/controller/WalletController.java",
                "controller": "WalletController",
                "method": "getMyMeetingSettlements",
                "httpMethod": "GET",
                "httpPath": "/api/v1/wallet/meeting-settlements",
                "targetLine": 282,
                "methodLine": 283
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/meeting_settlement/settlement_entries_provider_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/meeting_settlement/settlement_appeal_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F08-01",
      "domain": "플랜 마켓",
      "name": "내 플랜 목록과 새 플랜 생성",
      "scenarioCount": 9,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-01_my-plan-list/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-01_my-plan-list_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 9
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-01_my-plan-list/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F08-01:1",
            "label": "GET /api/v1/plans/me/created — 내가 만든 플랜 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "getMyCreatedPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/me/created",
                "targetLine": 304,
                "methodLine": 305
              }
            ]
          },
          {
            "id": "F08-01:2",
            "label": "GET /api/v1/plans/me/purchased — 구매한 플랜 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "getMyPurchasedPlans",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/me/purchased",
                "targetLine": 291,
                "methodLine": 292
              }
            ]
          },
          {
            "id": "F08-01:3",
            "label": "POST /api/v1/plans — DRAFT 플랜 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "addPlan",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_my_plans_state_surface_test.dart",
          "community_app/test/presentation/plan/screens/plan_create_recovery_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_my_plans_state_surface_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-02",
      "domain": "플랜 마켓",
      "name": "플랜 상세·미리보기와 관리 행동",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-02_plan-detail/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-02_plan-detail_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-02_plan-detail/backend.md",
        "total": 7,
        "verified": 7,
        "retired": 0,
        "entries": [
          {
            "id": "F08-02:1",
            "label": "GET /api/v1/plans/{planId} — 상세 기본 정보",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "getPlan",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/{planId}",
                "targetLine": 86,
                "methodLine": 87
              }
            ]
          },
          {
            "id": "F08-02:2",
            "label": "GET /api/v1/plans/{planId}/preview — 견본 미리보기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "getPreview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/{planId}/preview",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F08-02:3",
            "label": "PATCH /api/v1/plans/{planId} — 초안 기본 정보 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "modifyPlan",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/plans/{planId}",
                "targetLine": 119,
                "methodLine": 120
              }
            ]
          },
          {
            "id": "F08-02:4",
            "label": "DELETE /api/v1/plans/{planId} — 초안 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "deletePlan",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/plans/{planId}",
                "targetLine": 154,
                "methodLine": 155
              }
            ]
          },
          {
            "id": "F08-02:5",
            "label": "POST /api/v1/plans/{planId}/copy — 플랜 복제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "copyPlan",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/copy",
                "targetLine": 169,
                "methodLine": 170
              }
            ]
          },
          {
            "id": "F08-02:6",
            "label": "POST /api/v1/plans/{planId}/hide — 판매 중지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "hidePlan",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/hide",
                "targetLine": 233,
                "methodLine": 234
              }
            ]
          },
          {
            "id": "F08-02:7",
            "label": "GET /api/v1/plans/{planId}/blocks — 전체 블록 트리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "getBlockTree",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/{planId}/blocks",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/plan/screens/plan_detail_blocks_test.dart"
        ],
        "markerCandidateFiles": [
          "community_api/domain/src/test/java/com/endside/community/plan/service/PlanBlockServiceTest.java"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-03",
      "domain": "플랜 마켓",
      "name": "플랜 블록 편집·저장·복구",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-03_block-editor/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-03_block-editor_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-03_block-editor/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F08-03:1",
            "label": "GET /api/v1/plans/{planId}/blocks",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "getBlockTree",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/{planId}/blocks",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          },
          {
            "id": "F08-03:2",
            "label": "POST /api/v1/plans/{planId}/blocks",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "addBlock",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/blocks",
                "targetLine": 72,
                "methodLine": 73
              }
            ]
          },
          {
            "id": "F08-03:3",
            "label": "PATCH /api/v1/plans/{planId}/blocks/{blockId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "modifyBlock",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/plans/{planId}/blocks/{blockId}",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          },
          {
            "id": "F08-03:4",
            "label": "DELETE /api/v1/plans/{planId}/blocks/{blockId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "deleteBlock",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/plans/{planId}/blocks/{blockId}",
                "targetLine": 126,
                "methodLine": 127
              }
            ]
          },
          {
            "id": "F08-03:5",
            "label": "POST /api/v1/plans/{planId}/blocks/{blockId}/restore",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "restoreBlock",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/blocks/{blockId}/restore",
                "targetLine": 158,
                "methodLine": 159
              }
            ]
          },
          {
            "id": "F08-03:6",
            "label": "POST /api/v1/plans/{planId}/blocks/paste",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "pasteBlocks",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/blocks/paste",
                "targetLine": 88,
                "methodLine": 89
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_api/domain/src/test/java/com/endside/community/plan/service/PlanServiceTest.java"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-04",
      "domain": "플랜 마켓",
      "name": "블록 순서와 계층 변경",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-04_block-reorder/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-04_block-reorder_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-04_block-reorder/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F08-04:1",
            "label": "PUT /api/v1/plans/{planId}/blocks/reorder",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "reorderBlocks",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/plans/{planId}/blocks/reorder",
                "targetLine": 176,
                "methodLine": 177
              }
            ]
          },
          {
            "id": "F08-04:2",
            "label": "PATCH /api/v1/plans/{planId}/blocks/{blockId}/move",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanBlockController.java",
                "controller": "PlanBlockController",
                "method": "moveBlock",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/plans/{planId}/blocks/{blockId}/move",
                "targetLine": 192,
                "methodLine": 193
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/plan/screens/block_reorder_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-05",
      "domain": "플랜 마켓",
      "name": "플랜 공개와 예약 공개",
      "scenarioCount": 13,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-05_plan-publish/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-05_plan-publish_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 13
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-05_plan-publish/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F08-05:1",
            "label": "GET /api/v1/plans/{planId}/publish-readiness",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "getPublishReadiness",
                "httpMethod": "GET",
                "httpPath": "/api/v1/plans/{planId}/publish-readiness",
                "targetLine": 185,
                "methodLine": 186
              }
            ]
          },
          {
            "id": "F08-05:2",
            "label": "POST /api/v1/plans/{planId}/publish",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "publishPlan",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/publish",
                "targetLine": 202,
                "methodLine": 205
              }
            ]
          },
          {
            "id": "F08-05:3",
            "label": "PATCH /api/v1/plans/{planId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "modifyPlan",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/plans/{planId}",
                "targetLine": 119,
                "methodLine": 120
              }
            ]
          },
          {
            "id": "F08-05:4",
            "label": "POST /api/v1/authoring/schedules",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/authoring/controller/ScheduledPublishController.java",
                "controller": "ScheduledPublishController",
                "method": "schedule",
                "httpMethod": "POST",
                "httpPath": "/api/v1/authoring/schedules",
                "targetLine": 46,
                "methodLine": 47
              }
            ]
          },
          {
            "id": "F08-05:5",
            "label": "GET /api/v1/authoring/schedules",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/authoring/controller/ScheduledPublishController.java",
                "controller": "ScheduledPublishController",
                "method": "search",
                "httpMethod": "GET",
                "httpPath": "/api/v1/authoring/schedules",
                "targetLine": 61,
                "methodLine": 62
              }
            ]
          },
          {
            "id": "F08-05:6",
            "label": "DELETE /api/v1/authoring/schedules/{scheduleId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/authoring/controller/ScheduledPublishController.java",
                "controller": "ScheduledPublishController",
                "method": "cancel",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/authoring/schedules/{scheduleId}",
                "targetLine": 86,
                "methodLine": 87
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/plan/screens/plan_publish_operation_lock_test.dart",
          "community_app/test/presentation/plan/screens/plan_publish_readiness_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-06",
      "domain": "플랜 마켓",
      "name": "내 상품 등록·심사·판매 관리",
      "scenarioCount": 15,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-06_market-item-management/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-06_market-item-management_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 15
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-06_market-item-management/backend.md",
        "total": 9,
        "verified": 9,
        "retired": 0,
        "entries": [
          {
            "id": "F08-06:1",
            "label": "POST /api/v1/market/items — 아이템 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "addItem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items",
                "targetLine": 93,
                "methodLine": 94
              }
            ]
          },
          {
            "id": "F08-06:2",
            "label": "PUT /api/v1/market/items/{itemId} — 메타 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "modifyItem",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/market/items/{itemId}",
                "targetLine": 109,
                "methodLine": 110
              }
            ]
          },
          {
            "id": "F08-06:3",
            "label": "POST /api/v1/market/items/{itemId}/publish — 판매 시작",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "publishItem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items/{itemId}/publish",
                "targetLine": 123,
                "methodLine": 124
              }
            ]
          },
          {
            "id": "F08-06:4",
            "label": "POST /api/v1/market/items/{itemId}/stop — 판매 중지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "stopSelling",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items/{itemId}/stop",
                "targetLine": 148,
                "methodLine": 149
              }
            ]
          },
          {
            "id": "F08-06:5",
            "label": "DELETE /api/v1/market/items/{itemId} — Soft Remove",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "deleteItem",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/market/items/{itemId}",
                "targetLine": 173,
                "methodLine": 174
              }
            ]
          },
          {
            "id": "F08-06:6",
            "label": "GET /api/v1/market/items/me — 내 아이템 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "getMyItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items/me",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          },
          {
            "id": "F08-06:7",
            "label": "POST /api/v1/market/items/{itemId}/on-sale",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "activateSale",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items/{itemId}/on-sale",
                "targetLine": 135,
                "methodLine": 136
              }
            ]
          },
          {
            "id": "F08-06:8",
            "label": "GET /api/v1/market/items/{itemId}/review-history",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "getReviewHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items/{itemId}/review-history",
                "targetLine": 161,
                "methodLine": 162
              }
            ]
          },
          {
            "id": "F08-06:9",
            "label": "POST /api/v1/market/items/{itemId}/submit",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemModerationController.java",
                "controller": "MarketItemModerationController",
                "method": "submitForReview",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items/{itemId}/submit",
                "targetLine": 48,
                "methodLine": 49
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/presentation/market/market_item_edit_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-07",
      "domain": "플랜 마켓",
      "name": "크리에이터 프로필·판매 현황",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-07_creator-profile-stats/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-07_creator-profile-stats_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-07_creator-profile-stats/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F08-07:1",
            "label": "GET /api/v1/creators/{creatorId} — 공개 프로필",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/CreatorController.java",
                "controller": "CreatorController",
                "method": "getCreatorProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/creators/{creatorId}",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F08-07:2",
            "label": "GET /api/v1/creators/me/stats — 내 판매 통계",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/CreatorController.java",
                "controller": "CreatorController",
                "method": "getMyStats",
                "httpMethod": "GET",
                "httpPath": "/api/v1/creators/me/stats",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_market_discovery_funnel_test.dart",
          "community_app/test/presentation/profile/creator_stats_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_market_discovery_funnel_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-08",
      "domain": "플랜 마켓",
      "name": "마켓 메인 탐색",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-08_market-main-browse/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-08_market-main-browse_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-08_market-main-browse/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F08-08:1",
            "label": "GET /api/v1/market/categories — 카테고리 트리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketCategoryController.java",
                "controller": "MarketCategoryController",
                "method": "getCategories",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/categories",
                "targetLine": 30,
                "methodLine": 31
              }
            ]
          },
          {
            "id": "F08-08:2",
            "label": "GET /api/v1/market/items/popular — 인기 아이템",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketSearchController.java",
                "controller": "MarketSearchController",
                "method": "getPopularItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items/popular",
                "targetLine": 40,
                "methodLine": 41
              }
            ]
          },
          {
            "id": "F08-08:3",
            "label": "GET /api/v1/market/items — 마켓 아이템 목록 (페이지)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "getMarketItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items",
                "targetLine": 38,
                "methodLine": 39
              }
            ]
          },
          {
            "id": "F08-08:4",
            "label": "GET /api/v1/market/search — 분류 선택 시 본문 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketSearchController.java",
                "controller": "MarketSearchController",
                "method": "searchItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/search",
                "targetLine": 30,
                "methodLine": 31
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/market/market_category_filter_test.dart",
          "community_app/test/presentation/market/market_subscription_filter_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-09",
      "domain": "플랜 마켓",
      "name": "마켓 키워드 검색",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-09_market-search/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-09_market-search_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-09_market-search/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F08-09:1",
            "label": "GET /api/v1/market/search — 마켓 아이템 검색",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketSearchController.java",
                "controller": "MarketSearchController",
                "method": "searchItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/search",
                "targetLine": 30,
                "methodLine": 31
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_market_discovery_funnel_test.dart",
          "community_app/test/presentation/market/market_search_and_refund_list_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_market_discovery_funnel_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-10",
      "domain": "플랜 마켓",
      "name": "마켓 상품 상세·구매 입구",
      "scenarioCount": 12,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-10_market-item-detail/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-10_market-item-detail_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 12
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-10_market-item-detail/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F08-10:1",
            "label": "GET /api/v1/market/items/{itemId} — 상품 기본 정보",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemController.java",
                "controller": "MarketItemController",
                "method": "getMarketItem",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items/{itemId}",
                "targetLine": 49,
                "methodLine": 50
              }
            ]
          },
          {
            "id": "F08-10:2",
            "label": "GET /api/v1/market/items/{itemId}/bundles — 포함 번들 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/BundleController.java",
                "controller": "BundleController",
                "method": "getBundlesForItem",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items/{itemId}/bundles",
                "targetLine": 68,
                "methodLine": 69
              }
            ]
          },
          {
            "id": "F08-10:3",
            "label": "GET /api/v1/market/items/{itemId}/reviews — 상품 후기 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemReviewController.java",
                "controller": "MarketItemReviewController",
                "method": "getReviews",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/items/{itemId}/reviews",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/market/market_bundle_purchase_gate_test.dart",
          "community_app/test/widget/scope/market_purchase_money_gate_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-11",
      "domain": "플랜 마켓",
      "name": "상품·번들·플랜 구매",
      "scenarioCount": 14,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-11_purchase/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-11_purchase_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 14
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-11_purchase/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F08-11:1",
            "label": "POST /api/v1/market/items/{itemId}/purchase",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketPurchaseController.java",
                "controller": "MarketPurchaseController",
                "method": "purchaseItem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items/{itemId}/purchase",
                "targetLine": 38,
                "methodLine": 39
              }
            ]
          },
          {
            "id": "F08-11:2",
            "label": "POST /api/v1/market/bundles/{bundleId}/purchase",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketPurchaseController.java",
                "controller": "MarketPurchaseController",
                "method": "purchaseBundle",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/bundles/{bundleId}/purchase",
                "targetLine": 61,
                "methodLine": 62
              }
            ]
          },
          {
            "id": "F08-11:3",
            "label": "POST /api/v1/plans/{planId}/purchase",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "purchasePlan",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/purchase",
                "targetLine": 250,
                "methodLine": 253
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/test/data/repositories/market_purchase_idempotency_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/test/presentation/market/market_item_purchase_error_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F08-12",
      "domain": "플랜 마켓",
      "name": "내 보관함",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-12_my-collection/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-12_my-collection_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-12_my-collection/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F08-12:1",
            "label": "GET /api/v1/market/collection — 보유함 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/CollectionController.java",
                "controller": "CollectionController",
                "method": "getMyCollection",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/collection",
                "targetLine": 31,
                "methodLine": 32
              }
            ]
          },
          {
            "id": "F08-12:2",
            "label": "POST /api/v1/market/collection/{collectionId}/activate — 아이템 활성화",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/CollectionController.java",
                "controller": "CollectionController",
                "method": "activateItem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/collection/{collectionId}/activate",
                "targetLine": 46,
                "methodLine": 47
              }
            ]
          },
          {
            "id": "F08-12:3",
            "label": "GET /api/v1/market/collection/expiring — 만료 예정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/CollectionController.java",
                "controller": "CollectionController",
                "method": "getExpiringItems",
                "httpMethod": "GET",
                "httpPath": "/api/v1/market/collection/expiring",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F08-12:4",
            "label": "POST /api/v1/market/collection/{collectionId}/deliver — 구매 상품 전달",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/CollectionController.java",
                "controller": "CollectionController",
                "method": "deliver",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/collection/{collectionId}/deliver",
                "targetLine": 83,
                "methodLine": 84
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/money_wallet_unit_sites_test.dart",
          "community_app/test/presentation/plan/plan_publish_guidance_cards_test.dart",
          "community_app/test/presentation/support/guide_help_button_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-13",
      "domain": "플랜 마켓",
      "name": "구매 플랜으로 모임 만들기·후기 작성",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/08_plan_market/F08-13_plan-event-and-review/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-13_plan-event-and-review_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/08_plan_market/F08-13_plan-event-and-review/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F08-13:1",
            "label": "POST /api/v1/plans/{planId}/create-event — 플랜으로 이벤트 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/PlanController.java",
                "controller": "PlanController",
                "method": "addEventFromPlan",
                "httpMethod": "POST",
                "httpPath": "/api/v1/plans/{planId}/create-event",
                "targetLine": 270,
                "methodLine": 271
              }
            ]
          },
          {
            "id": "F08-13:2",
            "label": "POST /api/v1/market/items/{itemId}/reviews — 리뷰 작성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemReviewController.java",
                "controller": "MarketItemReviewController",
                "method": "addReview",
                "httpMethod": "POST",
                "httpPath": "/api/v1/market/items/{itemId}/reviews",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F08-13:3",
            "label": "PUT /api/v1/market/items/{itemId}/reviews/{reviewId} — 리뷰 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemReviewController.java",
                "controller": "MarketItemReviewController",
                "method": "modifyReview",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/market/items/{itemId}/reviews/{reviewId}",
                "targetLine": 61,
                "methodLine": 62
              }
            ]
          },
          {
            "id": "F08-13:4",
            "label": "DELETE /api/v1/market/items/{itemId}/reviews/{reviewId} — 리뷰 삭제 (soft)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/plan/controller/MarketItemReviewController.java",
                "controller": "MarketItemReviewController",
                "method": "deleteReview",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/market/items/{itemId}/reviews/{reviewId}",
                "targetLine": 75,
                "methodLine": 76
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/market/market_moderation_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-14",
      "domain": "플랜 마켓",
      "name": "마켓 구매 환불·부분 환불·분쟁",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-14_purchase-refund_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-14_purchase-refund_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_api/api-app/src/test/java/com/endside/community/payment/service/PlanLinkRefundRequestRaceCommitTest.java",
          "community_api/api-app/src/test/java/com/endside/community/payment/service/SellerEscalatedOperatorDecisionCommitTest.java",
          "community_app/test/core/utils/notification_router_dead_end_wiring_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F08-15",
      "domain": "플랜 마켓",
      "name": "크리에이터 매출 귀속·정산",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-15_creator-earning-coverage_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/08_plan_market/F08-15_creator-earning-coverage_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_api/domain/src/test/java/com/endside/community/plan/service/MarketPurchaseServiceTest.java",
          "community_app/test/presentation/market/market_refund_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F09-01",
      "domain": "프라이빗 데이팅",
      "name": "본인 인증과 증빙 검토",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-01_verification/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-01_verification_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-01_verification/backend.md",
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F09-01:1",
            "label": "POST /api/v1/date/verification/request — 인증 URL 발급",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "requestVerification",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/verification/request",
                "targetLine": 39,
                "methodLine": 40
              }
            ]
          },
          {
            "id": "F09-01:2",
            "label": "POST /api/v1/date/verification/verify — 인증 결과 회신",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "verify",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/verification/verify",
                "targetLine": 100,
                "methodLine": 101
              }
            ]
          },
          {
            "id": "F09-01:3",
            "label": "GET /api/v1/date/verification/status — 단건 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "getStatus",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/verification/status",
                "targetLine": 113,
                "methodLine": 114
              }
            ]
          },
          {
            "id": "F09-01:4",
            "label": "POST /api/v1/date/verification/manual-review",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "submitManualReview",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/verification/manual-review",
                "targetLine": 53,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F09-01:5",
            "label": "DELETE /api/v1/date/verification/manual-review",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "withdrawManualReview",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/date/verification/manual-review",
                "targetLine": 66,
                "methodLine": 68
              }
            ]
          },
          {
            "id": "F09-01:6",
            "label": "GET /api/v1/date/verification/manual-review",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "getManualReview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/verification/manual-review",
                "targetLine": 78,
                "methodLine": 80
              }
            ]
          },
          {
            "id": "F09-01:7",
            "label": "GET /api/v1/date/verification/providers",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "getProviders",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/verification/providers",
                "targetLine": 90,
                "methodLine": 91
              }
            ]
          },
          {
            "id": "F09-01:8",
            "label": "GET /api/v1/date/verification/nice/return",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateVerificationController.java",
                "controller": "DateVerificationController",
                "method": "niceReturn",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/verification/nice/return",
                "targetLine": 125,
                "methodLine": 126
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/date/date_verification_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F09-02",
      "domain": "프라이빗 데이팅",
      "name": "데이트 프로필 생성·편집과 사진 관리",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-02_profile/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-02_profile_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-02_profile/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F09-02:1",
            "label": "POST /api/v1/date/profile",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "addProfile",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/profile",
                "targetLine": 42,
                "methodLine": 43
              }
            ]
          },
          {
            "id": "F09-02:2",
            "label": "GET /api/v1/date/profile",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/profile",
                "targetLine": 55,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F09-02:3",
            "label": "PATCH /api/v1/date/profile",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "modifyProfile",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/date/profile",
                "targetLine": 69,
                "methodLine": 71
              }
            ]
          },
          {
            "id": "F09-02:4",
            "label": "PATCH /api/v1/date/profile/active",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "toggleActive",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/date/profile/active",
                "targetLine": 83,
                "methodLine": 85
              }
            ]
          },
          {
            "id": "F09-02:5",
            "label": "POST /api/v1/date/profile/photos",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "addPhoto",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/profile/photos",
                "targetLine": 97,
                "methodLine": 99
              }
            ]
          },
          {
            "id": "F09-02:6",
            "label": "DELETE /api/v1/date/profile/photos/{photoId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "deletePhoto",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/date/profile/photos/{photoId}",
                "targetLine": 111,
                "methodLine": 113
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F09-03",
      "domain": "프라이빗 데이팅",
      "name": "후보 탐색과 좋아요·넘김",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-03_candidate_swipe/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-03_candidate_swipe_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-03_candidate_swipe/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F09-03:1",
            "label": "GET /api/v1/date/profile/candidates",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "getCandidates",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/profile/candidates",
                "targetLine": 138,
                "methodLine": 139
              }
            ]
          },
          {
            "id": "F09-03:2",
            "label": "POST /api/v1/date/matches/action",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMatchController.java",
                "controller": "DateMatchController",
                "method": "performAction",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/matches/action",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F09-04",
      "domain": "프라이빗 데이팅",
      "name": "매칭 목록과 대화 연결",
      "scenarioCount": 5,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-04_match_list/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-04_match_list_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 5
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-04_match_list/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F09-04:1",
            "label": "GET /api/v1/date/matches — 매칭 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMatchController.java",
                "controller": "DateMatchController",
                "method": "getMatches",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/matches",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F09-04:2",
            "label": "GET /api/v1/date/matches/{matchId} — 매칭 단건",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMatchController.java",
                "controller": "DateMatchController",
                "method": "getMatch",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/matches/{matchId}",
                "targetLine": 72,
                "methodLine": 73
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F09-05",
      "domain": "프라이빗 데이팅",
      "name": "데이트 채팅과 전송 복구",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-05_chat/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-05_chat_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-05_chat/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F09-05:1",
            "label": "GET /api/v1/date/chats — 채팅방 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateChatController.java",
                "controller": "DateChatController",
                "method": "getChatRooms",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/chats",
                "targetLine": 40,
                "methodLine": 41
              }
            ]
          },
          {
            "id": "F09-05:2",
            "label": "GET /api/v1/date/chats/{roomId}/messages — 메시지 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateChatController.java",
                "controller": "DateChatController",
                "method": "getMessages",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/chats/{roomId}/messages",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          },
          {
            "id": "F09-05:3",
            "label": "POST /api/v1/date/chats/{roomId}/messages — 메시지 전송",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateChatController.java",
                "controller": "DateChatController",
                "method": "sendMessage",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/chats/{roomId}/messages",
                "targetLine": 91,
                "methodLine": 92
              }
            ]
          },
          {
            "id": "F09-05:4",
            "label": "PATCH /api/v1/date/chats/{roomId}/read — 읽음 처리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateChatController.java",
                "controller": "DateChatController",
                "method": "markAsRead",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/date/chats/{roomId}/read",
                "targetLine": 105,
                "methodLine": 106
              }
            ]
          },
          {
            "id": "F09-05:5",
            "label": "GET /api/v1/date/chats/{roomId}/access — 방 접근 확인",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateChatController.java",
                "controller": "DateChatController",
                "method": "access",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/chats/{roomId}/access",
                "targetLine": 66,
                "methodLine": 67
              }
            ]
          },
          {
            "id": "F09-05:6",
            "label": "GET /api/v1/date/chats/{roomId}/messages/since — 누락 메시지 복구",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateChatController.java",
                "controller": "DateChatController",
                "method": "messagesSince",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/chats/{roomId}/messages/since",
                "targetLine": 78,
                "methodLine": 79
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F09-06",
      "domain": "프라이빗 데이팅",
      "name": "만남 제안·상태 변경·본인 피드백",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-06_meeting_proposal/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-06_meeting_proposal_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-06_meeting_proposal/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F09-06:1",
            "label": "POST /api/v1/date/meetings — 만남 제안",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMeetingController.java",
                "controller": "DateMeetingController",
                "method": "proposeMeeting",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/meetings",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F09-06:2",
            "label": "PATCH /api/v1/date/meetings/{meetingId} — 만남 상태 변경",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMeetingController.java",
                "controller": "DateMeetingController",
                "method": "modifyMeetingStatus",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/date/meetings/{meetingId}",
                "targetLine": 48,
                "methodLine": 49
              }
            ]
          },
          {
            "id": "F09-06:3",
            "label": "GET /api/v1/date/meetings/match/{matchId} — 매치별 만남 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMeetingController.java",
                "controller": "DateMeetingController",
                "method": "getMeetings",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/meetings/match/{matchId}",
                "targetLine": 62,
                "methodLine": 63
              }
            ]
          },
          {
            "id": "F09-06:4",
            "label": "POST /api/v1/date/meetings/{meetingId}/feedback — 본인 피드백 제출",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMeetingFeedbackController.java",
                "controller": "DateMeetingFeedbackController",
                "method": "submitFeedback",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/meetings/{meetingId}/feedback",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F09-06:5",
            "label": "GET /api/v1/date/meetings/{meetingId}/feedback/me — 본인 피드백 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateMeetingFeedbackController.java",
                "controller": "DateMeetingFeedbackController",
                "method": "getMyFeedbackStatus",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/meetings/{meetingId}/feedback/me",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_dating_checkin_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_dating_checkin_mutation_test.dart",
          "community_app/scripts/e2e/run_p18_dating_direct_route_matrix.sh",
          "community_app/scripts/e2e/run_p19_dating_checkin_mutation.sh"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F09-07",
      "domain": "프라이빗 데이팅",
      "name": "데이트 차단과 안전 신고",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-07_block/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-07_block_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-07_block/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F09-07:1",
            "label": "GET /api/v1/date/blocks — 차단 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateBlockController.java",
                "controller": "DateBlockController",
                "method": "getBlocks",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/blocks",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F09-07:2",
            "label": "POST /api/v1/date/blocks/{targetUserId} — 차단",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateBlockController.java",
                "controller": "DateBlockController",
                "method": "blockUser",
                "httpMethod": "POST",
                "httpPath": "/api/v1/date/blocks/{targetUserId}",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          },
          {
            "id": "F09-07:3",
            "label": "DELETE /api/v1/date/blocks/{targetUserId} — 차단 해제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateBlockController.java",
                "controller": "DateBlockController",
                "method": "unblockUser",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/date/blocks/{targetUserId}",
                "targetLine": 61,
                "methodLine": 62
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F09-08",
      "domain": "프라이빗 데이팅",
      "name": "내 데이트 프로필 방문 기록",
      "scenarioCount": 5,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/09_private_date/F09-08_profile_views/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/09_private_date/F09-08_profile_views_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 5
      },
      "trace": {
        "backendPath": "business_logic/units/09_private_date/F09-08_profile_views/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F09-08:1",
            "label": "GET /api/v1/date/profile/views — 조회 이력 페이지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/privatedate/controller/DateProfileController.java",
                "controller": "DateProfileController",
                "method": "getProfileViews",
                "httpMethod": "GET",
                "httpPath": "/api/v1/date/profile/views",
                "targetLine": 125,
                "methodLine": 126
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F10-01",
      "domain": "캘린더",
      "name": "월간·일간 통합 달력",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/10_calendar/F10-01_unified-calendar-view/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/10_calendar/F10-01_unified-calendar-view_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/10_calendar/F10-01_unified-calendar-view/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F10-01:1",
            "label": "GET /api/v1/calendar/monthly — 월간 통합 캘린더",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/CalendarIntegrationController.java",
                "controller": "CalendarIntegrationController",
                "method": "getMonthlyCalendar",
                "httpMethod": "GET",
                "httpPath": "/api/v1/calendar/monthly",
                "targetLine": 42,
                "methodLine": 43
              }
            ]
          },
          {
            "id": "F10-01:2",
            "label": "GET /api/v1/calendar/daily — 일간 통합 캘린더",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/CalendarIntegrationController.java",
                "controller": "CalendarIntegrationController",
                "method": "getDailyCalendar",
                "httpMethod": "GET",
                "httpPath": "/api/v1/calendar/daily",
                "targetLine": 55,
                "methodLine": 56
              }
            ]
          },
          {
            "id": "F10-01:3",
            "label": "GET /api/v1/calendar/range — 임의 기간 통합 캘린더",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/CalendarIntegrationController.java",
                "controller": "CalendarIntegrationController",
                "method": "getRangeCalendar",
                "httpMethod": "GET",
                "httpPath": "/api/v1/calendar/range",
                "targetLine": 68,
                "methodLine": 69
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/data/models/support/user_guide_purpose_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F10-02",
      "domain": "캘린더",
      "name": "달력 항목과 상세 연결",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/10_calendar/F10-02_calendar-item-routing/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/10_calendar/F10-02_calendar-item-routing_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/10_calendar/F10-02_calendar-item-routing/backend.md",
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/data/models/support/user_guide_purpose_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F10-03",
      "domain": "캘린더",
      "name": "본인 가능 시간 등록·수정·삭제",
      "scenarioCount": 9,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/10_calendar/F10-03_single-availability-crud/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/10_calendar/F10-03_single-availability-crud_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 9
      },
      "trace": {
        "backendPath": "business_logic/units/10_calendar/F10-03_single-availability-crud/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F10-03:1",
            "label": "POST /api/v1/availability — 단일 가용성 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "addAvailability",
                "httpMethod": "POST",
                "httpPath": "/api/v1/availability",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          },
          {
            "id": "F10-03:2",
            "label": "GET /api/v1/availability — 본인 가용성 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "getAvailabilities",
                "httpMethod": "GET",
                "httpPath": "/api/v1/availability",
                "targetLine": 64,
                "methodLine": 65
              }
            ]
          },
          {
            "id": "F10-03:3",
            "label": "GET /api/v1/availability/{availabilityId} — 단건 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "getAvailability",
                "httpMethod": "GET",
                "httpPath": "/api/v1/availability/{availabilityId}",
                "targetLine": 79,
                "methodLine": 80
              }
            ]
          },
          {
            "id": "F10-03:4",
            "label": "PATCH /api/v1/availability/{availabilityId} — 단건 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "modifyAvailability",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/availability/{availabilityId}",
                "targetLine": 109,
                "methodLine": 110
              }
            ]
          },
          {
            "id": "F10-03:5",
            "label": "DELETE /api/v1/availability/{availabilityId}?force= — 단건 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "deleteAvailability",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/availability/{availabilityId}",
                "targetLine": 123,
                "methodLine": 124
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart",
          "community_app/test/data/models/support/user_guide_purpose_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart",
          "community_app/scripts/e2e/run_p65_calendar_availability_mutation_matrix.sh"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p65_calendar_availability_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F10-04",
      "domain": "캘린더",
      "name": "반복 가능 시간 규칙 관리",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/10_calendar/F10-04_recurring-availability-rule/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/10_calendar/F10-04_recurring-availability-rule_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/10_calendar/F10-04_recurring-availability-rule/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F10-04:1",
            "label": "POST /api/v1/availability/recurring — 반복 규칙 생성",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "addRecurringAvailability",
                "httpMethod": "POST",
                "httpPath": "/api/v1/availability/recurring",
                "targetLine": 137,
                "methodLine": 138
              }
            ]
          },
          {
            "id": "F10-04:2",
            "label": "GET /api/v1/availability/recurring/{ruleId} — 규칙 단건 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "getRecurrenceRule",
                "httpMethod": "GET",
                "httpPath": "/api/v1/availability/recurring/{ruleId}",
                "targetLine": 162,
                "methodLine": 163
              }
            ]
          },
          {
            "id": "F10-04:3",
            "label": "PATCH /api/v1/availability/recurring/{ruleId} — 규칙 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "modifyRecurrenceRule",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/availability/recurring/{ruleId}",
                "targetLine": 175,
                "methodLine": 176
              }
            ]
          },
          {
            "id": "F10-04:4",
            "label": "DELETE /api/v1/availability/recurring/{ruleId} — 규칙 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "deleteRecurrenceRule",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/availability/recurring/{ruleId}",
                "targetLine": 189,
                "methodLine": 190
              }
            ]
          },
          {
            "id": "F10-04:5",
            "label": "GET /api/v1/availability/expand?ruleId=&from=&to= — 펼침 미리보기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/calendar/controller/AvailabilityController.java",
                "controller": "AvailabilityController",
                "method": "expandRecurrence",
                "httpMethod": "GET",
                "httpPath": "/api/v1/availability/expand",
                "targetLine": 205,
                "methodLine": 206
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart",
          "community_app/test/data/models/support/user_guide_purpose_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart",
          "community_app/scripts/e2e/run_p65_calendar_availability_mutation_matrix.sh"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_calendar_availability_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p65_calendar_availability_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 2,
      "pendingReview": 0
    },
    {
      "id": "F10-05",
      "domain": "캘린더",
      "name": "타 사용자 가능 시간 공개 기능 폐기와 비공개 경계",
      "scenarioCount": 5,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/10_calendar/F10-05_other-user-availability/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/10_calendar/F10-05_other-user-availability_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 5
      },
      "trace": {
        "backendPath": "business_logic/units/10_calendar/F10-05_other-user-availability/backend.md",
        "total": 2,
        "verified": 0,
        "retired": 2,
        "entries": [
          {
            "id": "F10-05:1",
            "label": "GET /api/v1/users/{userId}/availabilities/public — 공개 가용성 조회",
            "status": "retired",
            "note": "개인 가용시간은 본인만 관리하기로 결정해 타인 조회 기능과 서버 파일을 제거했다. 복구 대상이 아니다.",
            "endpoints": []
          },
          {
            "id": "F10-05:2",
            "label": "GET /api/v1/users/{userId}/availabilities/friends — 친구 가용성 조회",
            "status": "retired",
            "note": "개인 가용시간은 본인만 관리하기로 결정해 타인 조회 기능과 서버 파일을 제거했다. 복구 대상이 아니다.",
            "endpoints": []
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/data/models/support/user_guide_purpose_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "retired",
      "proof": "none",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-01",
      "domain": "리뷰 & 신고",
      "name": "이벤트 후기 작성과 선택형 피드백",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/11_review_report/F11-01_event-review-write/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-01_event-review-write_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/11_review_report/F11-01_event-review-write/backend.md",
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-02",
      "domain": "리뷰 & 신고",
      "name": "이벤트 후기와 사용자가 받은 후기 조회",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/11_review_report/F11-02_review-list/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-02_review-list_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/11_review_report/F11-02_review-list/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F11-02:1",
            "label": "GET /api/v1/events/{eventId}/reviews — 이벤트 리뷰 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReviewController.java",
                "controller": "ReviewController",
                "method": "getReviewsByEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/reviews",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F11-02:2",
            "label": "GET /api/v1/users/{userId}/reviews — 사용자가 받은 리뷰 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReviewController.java",
                "controller": "ReviewController",
                "method": "getReviewsByUser",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{userId}/reviews",
                "targetLine": 70,
                "methodLine": 71
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-03",
      "domain": "리뷰 & 신고",
      "name": "후기 수정과 삭제",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/11_review_report/F11-03_review-edit-delete/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-03_review-edit-delete_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/11_review_report/F11-03_review-edit-delete/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F11-03:1",
            "label": "PATCH /api/v1/reviews/{reviewId} — 리뷰 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReviewController.java",
                "controller": "ReviewController",
                "method": "modifyReview",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/reviews/{reviewId}",
                "targetLine": 97,
                "methodLine": 98
              }
            ]
          },
          {
            "id": "F11-03:2",
            "label": "DELETE /api/v1/reviews/{reviewId} — 리뷰 삭제 (soft)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReviewController.java",
                "controller": "ReviewController",
                "method": "deleteReview",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/reviews/{reviewId}",
                "targetLine": 111,
                "methodLine": 112
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_review_edit_delete_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_review_edit_delete_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_review_edit_delete_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_review_edit_delete_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p63_review_edit_delete_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-04",
      "domain": "리뷰 & 신고",
      "name": "신고 접수·관할 결정·본인 처리 내역",
      "scenarioCount": 9,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/11_review_report/F11-04_report/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-04_report_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 9
      },
      "trace": {
        "backendPath": "business_logic/units/11_review_report/F11-04_report/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F11-04:1",
            "label": "POST /api/v1/reports — 신고 접수",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReportController.java",
                "controller": "ReportController",
                "method": "addReport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/reports",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F11-04:2",
            "label": "GET /api/v1/reports/me — 내가 접수한 신고 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReportController.java",
                "controller": "ReportController",
                "method": "getMyReports",
                "httpMethod": "GET",
                "httpPath": "/api/v1/reports/me",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F11-04:3",
            "label": "GET /api/v1/reports/me/{reportId} — 내가 접수한 신고 상세",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReportController.java",
                "controller": "ReportController",
                "method": "getMyReport",
                "httpMethod": "GET",
                "httpPath": "/api/v1/reports/me/{reportId}",
                "targetLine": 57,
                "methodLine": 58
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_report_mutation_test.dart",
          "community_app/test/widget/report_screen_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_report_mutation_test.dart",
          "community_app/test/presentation/review/review_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_report_mutation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_report_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p69_report_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-05",
      "domain": "리뷰 & 신고",
      "name": "신뢰점수 계산과 본인 변동 이력",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/11_review_report/F11-05_trust-score/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-05_trust-score_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/11_review_report/F11-05_trust-score/backend.md",
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/review/review_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-06",
      "domain": "리뷰 & 신고",
      "name": "나의 모임 성향과 선호 관리",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/11_review_report/F11-06_taste-profile/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-06_taste-profile_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/11_review_report/F11-06_taste-profile/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F11-06:1",
            "label": "GET /api/v1/taste/profile (나의 모임 성향)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/TasteProfileController.java",
                "controller": "TasteProfileController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/taste/profile",
                "targetLine": 30,
                "methodLine": 31
              }
            ]
          },
          {
            "id": "F11-06:2",
            "label": "PUT /api/v1/taste/preferences (스스로 고른 선호 저장)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/TasteProfileController.java",
                "controller": "TasteProfileController",
                "method": "modifyPreferences",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/taste/preferences",
                "targetLine": 42,
                "methodLine": 43
              }
            ]
          },
          {
            "id": "F11-06:3",
            "label": "POST /api/v1/taste/predictions/next (지금 보여 줄 예측)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/TastePredictionController.java",
                "controller": "TastePredictionController",
                "method": "showNextPrediction",
                "httpMethod": "POST",
                "httpPath": "/api/v1/taste/predictions/next",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          },
          {
            "id": "F11-06:4",
            "label": "PUT /api/v1/taste/predictions/{predictionId}/answer (예측에 답하기)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/TastePredictionController.java",
                "controller": "TastePredictionController",
                "method": "answerPrediction",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/taste/predictions/{predictionId}/answer",
                "targetLine": 57,
                "methodLine": 58
              }
            ]
          },
          {
            "id": "F11-06:5",
            "label": "PUT /api/v1/taste/predictions/settings (예측 받기 켜고 끄기)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/TastePredictionController.java",
                "controller": "TastePredictionController",
                "method": "modifyPredictionSettings",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/taste/predictions/settings",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/core/router/account_lock_router_gate_test.dart",
          "community_app/test/core/router/account_lock_routes_test.dart",
          "community_app/test/presentation/dispute/dispute_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F11-07",
      "domain": "리뷰 & 신고",
      "name": "호스트 후기 답변과 임시 숨김",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/11_review_report/F11-07_review-moderation_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/11_review_report/F11-07_review-moderation_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/warning/warning_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F12-01",
      "domain": "알림",
      "name": "알림 목록 조회 & 읽음 관리",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/12_notification/F12-01_notification-list-read/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/12_notification/F12-01_notification-list-read_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/12_notification/F12-01_notification-list-read/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F12-01:1",
            "label": "앱 커서 조회와 MCP 위임 쪽 번호 조회 — 알림함",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getNotifications",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications",
                "targetLine": 42,
                "methodLine": 43
              },
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getNotificationsAfter",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications/cursor",
                "targetLine": 55,
                "methodLine": 56
              }
            ]
          },
          {
            "id": "F12-01:2",
            "label": "GET /api/v1/notifications/unread-count — 미읽음 수 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getUnreadCount",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications/unread-count",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          },
          {
            "id": "F12-01:3",
            "label": "PATCH /api/v1/notifications/{notificationId}/read — 개별 읽음 처리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "markAsRead",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/notifications/{notificationId}/read",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F12-01:4",
            "label": "PATCH /api/v1/notifications/read-all — 전체 읽음 처리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "markAllAsRead",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/notifications/read-all",
                "targetLine": 117,
                "methodLine": 118
              }
            ]
          },
          {
            "id": "F12-01:5",
            "label": "DELETE /api/v1/notifications/{notificationId} — 개별 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "deleteNotification",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/notifications/{notificationId}",
                "targetLine": 129,
                "methodLine": 130
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md"
        ]
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F12-02",
      "domain": "알림",
      "name": "알림 그룹 보기 & 미읽음 배지",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/12_notification/F12-02_notification-grouped-badge/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/12_notification/F12-02_notification-grouped-badge_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/12_notification/F12-02_notification-grouped-badge/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F12-02:1",
            "label": "GET /api/v1/notifications/grouped/cursor — 그룹 카드 리스트",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getGroupedNotificationsAfter",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications/grouped/cursor",
                "targetLine": 68,
                "methodLine": 69
              }
            ]
          },
          {
            "id": "F12-02:2",
            "label": "GET /api/v1/notifications/unread-count — 하단 탭 배지 데이터원",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getUnreadCount",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications/unread-count",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 4,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart",
          "community_app/test/data/repositories/notification_cursor_wire_test.dart",
          "community_app/test/domain/providers/notification/grouped_notification_paging_test.dart",
          "community_app/test/domain/providers/notification/notification_list_provider_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F12-03",
      "domain": "알림",
      "name": "카테고리별 알림 설정",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/12_notification/F12-03_category-settings/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/12_notification/F12-03_category-settings_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/12_notification/F12-03_category-settings/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F12-03:1",
            "label": "GET /api/v1/notifications/settings — 전체 설정 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getSettings",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications/settings",
                "targetLine": 142,
                "methodLine": 143
              }
            ]
          },
          {
            "id": "F12-03:2",
            "label": "PATCH /api/v1/notifications/settings — 단일 type 토글 변경",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "modifySettings",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/notifications/settings",
                "targetLine": 166,
                "methodLine": 167
              }
            ]
          },
          {
            "id": "F12-03:3",
            "label": "PATCH /api/v1/notifications/settings/bulk — 카테고리 수신 설정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "modifySettingsBulk",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/notifications/settings/bulk",
                "targetLine": 154,
                "methodLine": 155
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F12-04",
      "domain": "알림",
      "name": "방해금지 시간 설정",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/12_notification/F12-04_quiet-hours/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/12_notification/F12-04_quiet-hours_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/12_notification/F12-04_quiet-hours/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F12-04:1",
            "label": "GET /api/v1/notifications/settings/quiet-hours — 방해금지 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "getQuietHours",
                "httpMethod": "GET",
                "httpPath": "/api/v1/notifications/settings/quiet-hours",
                "targetLine": 179,
                "methodLine": 180
              }
            ]
          },
          {
            "id": "F12-04:2",
            "label": "PUT /api/v1/notifications/settings/quiet-hours — 방해금지 저장 (upsert)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/NotificationController.java",
                "controller": "NotificationController",
                "method": "modifyQuietHours",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/notifications/settings/quiet-hours",
                "targetLine": 190,
                "methodLine": 191
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F12-05",
      "domain": "알림",
      "name": "푸시 기기 관리",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/12_notification/F12-05_device-token-management/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/12_notification/F12-05_device-token-management_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/12_notification/F12-05_device-token-management/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F12-05:1",
            "label": "GET /api/v1/device-tokens — 내 기기 목록 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/DeviceTokenController.java",
                "controller": "DeviceTokenController",
                "method": "getMyDevices",
                "httpMethod": "GET",
                "httpPath": "/api/v1/device-tokens",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F12-05:2",
            "label": "POST /api/v1/device-tokens — 신규 토큰 등록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/DeviceTokenController.java",
                "controller": "DeviceTokenController",
                "method": "registerToken",
                "httpMethod": "POST",
                "httpPath": "/api/v1/device-tokens",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F12-05:3",
            "label": "PUT /api/v1/device-tokens/token — 토큰 갱신 (atomic 교체)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/DeviceTokenController.java",
                "controller": "DeviceTokenController",
                "method": "refreshToken",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/device-tokens/token",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          },
          {
            "id": "F12-05:4",
            "label": "DELETE /api/v1/device-tokens/{deviceId} — 기기 ID로 비활성화",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/DeviceTokenController.java",
                "controller": "DeviceTokenController",
                "method": "deleteDevice",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/device-tokens/{deviceId}",
                "targetLine": 71,
                "methodLine": 72
              }
            ]
          },
          {
            "id": "F12-05:5",
            "label": "DELETE /api/v1/device-tokens?token=xxx — 토큰 문자열로 비활성화 (로그아웃 시)",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/notification/controller/DeviceTokenController.java",
                "controller": "DeviceTokenController",
                "method": "deleteToken",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/device-tokens",
                "targetLine": 84,
                "methodLine": 85
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart",
          "community_app/integration_test/seed_notification_permission_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 5,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart",
          "community_app/integration_test/seed_notification_permission_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p67_notification_mutation_matrix.sh",
          "community_app/scripts/e2e/run_p68_notification_permission_matrix.sh"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F12-06",
      "domain": "알림",
      "name": "알림 권한 인라인 안내 배너",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/12_notification/F12-06_permission-banner/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/12_notification/F12-06_permission-banner_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/12_notification/F12-06_permission-banner/backend.md",
        "total": 0,
        "verified": 0,
        "retired": 0,
        "entries": []
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart",
          "community_app/integration_test/seed_notification_permission_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 5,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_notification_mutation_test.dart",
          "community_app/integration_test/seed_notification_permission_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p67_notification_mutation_matrix.sh",
          "community_app/scripts/e2e/run_p68_notification_permission_matrix.sh"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F13-01",
      "domain": "프로필 & 설정",
      "name": "내·타인 프로필과 작성 글",
      "scenarioCount": 15,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-01_profile-hub/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-01_profile-hub_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 15
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-01_profile-hub/backend.md",
        "total": 9,
        "verified": 9,
        "retired": 0,
        "entries": [
          {
            "id": "F13-01:1",
            "label": "GET /api/v1/users/me — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F13-01:2",
            "label": "GET /api/v1/users/me/met-people — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/connectivity/controller/MetPeopleController.java",
                "controller": "MetPeopleController",
                "method": "getMetPeople",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/met-people",
                "targetLine": 36,
                "methodLine": 37
              }
            ]
          },
          {
            "id": "F13-01:3",
            "label": "GET /api/v1/traits/questions — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/trait/controller/TraitController.java",
                "controller": "TraitController",
                "method": "getQuestions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/traits/questions",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          },
          {
            "id": "F13-01:4",
            "label": "POST /api/v1/traits/sessions — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/trait/controller/TraitController.java",
                "controller": "TraitController",
                "method": "startSession",
                "httpMethod": "POST",
                "httpPath": "/api/v1/traits/sessions",
                "targetLine": 53,
                "methodLine": 54
              }
            ]
          },
          {
            "id": "F13-01:5",
            "label": "POST /api/v1/traits/sessions/{sessionId}/submit — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/trait/controller/TraitController.java",
                "controller": "TraitController",
                "method": "submit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/traits/sessions/{sessionId}/submit",
                "targetLine": 63,
                "methodLine": 64
              }
            ]
          },
          {
            "id": "F13-01:6",
            "label": "GET /api/v1/traits/me — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/trait/controller/TraitController.java",
                "controller": "TraitController",
                "method": "getMyScores",
                "httpMethod": "GET",
                "httpPath": "/api/v1/traits/me",
                "targetLine": 77,
                "methodLine": 78
              }
            ]
          },
          {
            "id": "F13-01:7",
            "label": "GET /api/v1/users/{userId}/profile — 내·타인 프로필",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "getUserProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{userId}/profile",
                "targetLine": 78,
                "methodLine": 79
              }
            ]
          },
          {
            "id": "F13-01:8",
            "label": "GET /api/v1/users/{targetUserId}/club-posts — 열람 가능한 작성 글",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/club/controller/UserClubPostController.java",
                "controller": "UserClubPostController",
                "method": "getUserClubPosts",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{targetUserId}/club-posts",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F13-01:9",
            "label": "GET /api/v1/users/{userId}/reviews — 받은 후기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/review/controller/ReviewController.java",
                "controller": "ReviewController",
                "method": "getReviewsByUser",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{userId}/reviews",
                "targetLine": 70,
                "methodLine": 71
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F13-02",
      "domain": "프로필 & 설정",
      "name": "프로필 수정",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-02_profile-edit/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-02_profile-edit_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-02_profile-edit/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F13-02:1",
            "label": "PATCH /api/v1/users/me — 내 프로필 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "modifyMyProfile",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/users/me",
                "targetLine": 91,
                "methodLine": 92
              }
            ]
          },
          {
            "id": "F13-02:2",
            "label": "GET /api/v1/users/me — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_profile_edit_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_profile_edit_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p62_profile_edit_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F13-03",
      "domain": "프로필 & 설정",
      "name": "다중 주소 관리",
      "scenarioCount": 11,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-03_address-management/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-03_address-management_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 11
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-03_address-management/backend.md",
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F13-03:1",
            "label": "GET /api/v1/users/me/addresses — 내 주소 목록 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserAddressController.java",
                "controller": "UserAddressController",
                "method": "getAddresses",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/addresses",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F13-03:2",
            "label": "GET /api/v1/users/me/addresses/{addressId} — 주소 단건 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserAddressController.java",
                "controller": "UserAddressController",
                "method": "getAddress",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/addresses/{addressId}",
                "targetLine": 44,
                "methodLine": 45
              }
            ]
          },
          {
            "id": "F13-03:3",
            "label": "POST /api/v1/users/me/addresses — 주소 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserAddressController.java",
                "controller": "UserAddressController",
                "method": "addAddress",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/addresses",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F13-03:4",
            "label": "PUT /api/v1/users/me/addresses/{addressId} — 주소 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserAddressController.java",
                "controller": "UserAddressController",
                "method": "modifyAddress",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/addresses/{addressId}",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          },
          {
            "id": "F13-03:5",
            "label": "DELETE /api/v1/users/me/addresses/{addressId} — 주소 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserAddressController.java",
                "controller": "UserAddressController",
                "method": "deleteAddress",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/users/me/addresses/{addressId}",
                "targetLine": 82,
                "methodLine": 83
              }
            ]
          },
          {
            "id": "F13-03:6",
            "label": "GET /api/v1/location/geocode — 프로필·성향·만난 사람·주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/GeocodingController.java",
                "controller": "GeocodingController",
                "method": "geocode",
                "httpMethod": "GET",
                "httpPath": "/api/v1/location/geocode",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F13-04",
      "domain": "프로필 & 설정",
      "name": "선호 태그 관리",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-04_preference-tags/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-04_preference-tags_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-04_preference-tags/backend.md",
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F13-04:1",
            "label": "GET /api/v1/users/me/preference-tags — 본인 태그 목록",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "getMyTags",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/preference-tags",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F13-04:2",
            "label": "POST /api/v1/users/me/preference-tags — 태그 단건 추가",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "addTag",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/preference-tags",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F13-04:3",
            "label": "PUT /api/v1/users/me/preference-tags/{tagId} — 태그 단건 수정",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "modifyTag",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/preference-tags/{tagId}",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          },
          {
            "id": "F13-04:4",
            "label": "DELETE /api/v1/users/me/preference-tags/{tagId} — 태그 단건 삭제",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserPreferenceTagController.java",
                "controller": "UserPreferenceTagController",
                "method": "deleteTag",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/users/me/preference-tags/{tagId}",
                "targetLine": 72,
                "methodLine": 73
              }
            ]
          },
          {
            "id": "F13-04:5",
            "label": "GET /api/v1/interests/catalog — 관심사 카탈로그",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/InterestCatalogController.java",
                "controller": "InterestCatalogController",
                "method": "getCatalog",
                "httpMethod": "GET",
                "httpPath": "/api/v1/interests/catalog",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F13-05",
      "domain": "프로필 & 설정",
      "name": "데이터 내보내기",
      "scenarioCount": 8,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-05_data-export/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-05_data-export_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 8
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-05_data-export/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F13-05:1",
            "label": "POST /api/v1/users/me/data-export — 데이터 내보내기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/DataPrivacyController.java",
                "controller": "DataPrivacyController",
                "method": "requestExport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/data-export",
                "targetLine": 35,
                "methodLine": 36
              }
            ]
          },
          {
            "id": "F13-05:2",
            "label": "GET /api/v1/users/me/data-export/status — 데이터 내보내기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/DataPrivacyController.java",
                "controller": "DataPrivacyController",
                "method": "getExportStatus",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/data-export/status",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F13-06",
      "domain": "프로필 & 설정",
      "name": "계정 삭제 요청과 취소",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-06_account-deletion/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-06_account-deletion_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-06_account-deletion/backend.md",
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F13-06:1",
            "label": "GET /api/v1/users/me/deactivation-check — 삭제 예약·점검·상태·취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "checkDeactivation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/deactivation-check",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F13-06:2",
            "label": "POST /api/v1/users/me/data-deletion — 삭제 예약·점검·상태·취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/DataPrivacyController.java",
                "controller": "DataPrivacyController",
                "method": "requestDeletion",
                "httpMethod": "POST",
                "httpPath": "/api/v1/users/me/data-deletion",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          },
          {
            "id": "F13-06:3",
            "label": "GET /api/v1/users/me/data-deletion/status — 삭제 예약·점검·상태·취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/DataPrivacyController.java",
                "controller": "DataPrivacyController",
                "method": "getDeletionStatus",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/data-deletion/status",
                "targetLine": 73,
                "methodLine": 74
              }
            ]
          },
          {
            "id": "F13-06:4",
            "label": "DELETE /api/v1/users/me/data-deletion — 삭제 예약·점검·상태·취소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/DataPrivacyController.java",
                "controller": "DataPrivacyController",
                "method": "cancelDeletion",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/users/me/data-deletion",
                "targetLine": 84,
                "methodLine": 85
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/core/router/account_lock_server_mirror_test.dart",
          "community_app/test/core/router/reconsent_router_gate_test.dart",
          "community_app/test/presentation/profile/data_privacy_guidance_card_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F13-07",
      "domain": "프로필 & 설정",
      "name": "계정 즉시 탈퇴",
      "scenarioCount": 10,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/13_profile_settings/F13-07_account-deactivation/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/13_profile_settings/F13-07_account-deactivation_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 10
      },
      "trace": {
        "backendPath": "business_logic/units/13_profile_settings/F13-07_account-deactivation/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F13-07:1",
            "label": "GET /api/v1/users/me/deactivation-check — 탈퇴 가능 여부 점검",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "checkDeactivation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/deactivation-check",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F13-07:2",
            "label": "DELETE /api/v1/users/me — 계정 즉시 비활성화",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "deleteMyAccount",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/users/me",
                "targetLine": 116,
                "methodLine": 117
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F14-01",
      "domain": "위치 & 길찾기",
      "name": "이벤트 위치 공유와 조회",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/14_location_directions/F14-01_event-location-share/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/14_location_directions/F14-01_event-location-share_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/14_location_directions/F14-01_event-location-share/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F14-01:1",
            "label": "POST /api/v1/events/{eventId}/location/opt-in — 위치 공유 시작",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/LocationController.java",
                "controller": "LocationController",
                "method": "optIn",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/location/opt-in",
                "targetLine": 34,
                "methodLine": 35
              }
            ]
          },
          {
            "id": "F14-01:2",
            "label": "POST /api/v1/events/{eventId}/location/update — 내 위치 좌표 갱신",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/LocationController.java",
                "controller": "LocationController",
                "method": "modifyLocation",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/location/update",
                "targetLine": 60,
                "methodLine": 61
              }
            ]
          },
          {
            "id": "F14-01:3",
            "label": "GET /api/v1/events/{eventId}/location — 이벤트 참석자 위치 목록 조회",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/LocationController.java",
                "controller": "LocationController",
                "method": "getEventLocations",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/location",
                "targetLine": 74,
                "methodLine": 75
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 2,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_location_share_mutation_test.dart",
          "community_app/test/presentation/search/saved_search_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 3,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart",
          "community_app/scripts/e2e/run_p64_location_share_mutation_matrix.sh"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_location_share_mutation_test.dart",
          "community_app/scripts/e2e/SCENARIO_MATRIX_INDEX.md",
          "community_app/scripts/e2e/run_p64_location_share_mutation_matrix.sh"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F14-02",
      "domain": "위치 & 길찾기",
      "name": "위치 공유 중단과 이벤트 설정",
      "scenarioCount": 5,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/14_location_directions/F14-02_location-opt-out/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/14_location_directions/F14-02_location-opt-out_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 5
      },
      "trace": {
        "backendPath": "business_logic/units/14_location_directions/F14-02_location-opt-out/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F14-02:1",
            "label": "POST /api/v1/events/{eventId}/location/opt-out — 위치 공유 중지",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/LocationController.java",
                "controller": "LocationController",
                "method": "optOut",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/location/opt-out",
                "targetLine": 47,
                "methodLine": 48
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart",
          "community_app/scripts/e2e/run_p64_location_share_mutation_matrix.sh"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F14-03",
      "domain": "위치 & 길찾기",
      "name": "위치 공유 만료와 연장",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/14_location_directions/F14-03_location-extend/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/14_location_directions/F14-03_location-extend_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/14_location_directions/F14-03_location-extend/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F14-03:1",
            "label": "POST /api/v1/events/{eventId}/location/extend — 위치 공유 만료 연장",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/LocationController.java",
                "controller": "LocationController",
                "method": "extendShare",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/location/extend",
                "targetLine": 99,
                "methodLine": 100
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_api/domain/src/test/java/com/endside/community/location/service/LocationServiceTest.java"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart",
          "community_app/scripts/e2e/run_p64_location_share_mutation_matrix.sh"
        ],
        "markerCandidateFiles": []
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F14-04",
      "domain": "위치 & 길찾기",
      "name": "이벤트 위치 개인정보와 열람 기록",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/14_location_directions/F14-04_location-privacy-dashboard/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/14_location_directions/F14-04_location-privacy-dashboard_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/14_location_directions/F14-04_location-privacy-dashboard/backend.md",
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F14-04:1",
            "label": "GET /api/v1/events/{eventId}/location/privacy — 위치 프라이버시 대시보드",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/LocationController.java",
                "controller": "LocationController",
                "method": "getPrivacyDashboard",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/location/privacy",
                "targetLine": 87,
                "methodLine": 88
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 1,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 1,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_location_share_mutation_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/integration_test/seed_location_share_mutation_test.dart",
          "community_app/scripts/e2e/run_p64_location_share_mutation_matrix.sh"
        ],
        "markerCandidateFiles": [
          "community_app/integration_test/seed_location_share_mutation_test.dart"
        ]
      },
      "evidenceStage": 3,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F14-05",
      "domain": "위치 & 길찾기",
      "name": "이벤트 길찾기와 참석자 거리",
      "scenarioCount": 6,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/14_location_directions/F14-05_event-directions/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/14_location_directions/F14-05_event-directions_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 6
      },
      "trace": {
        "backendPath": "business_logic/units/14_location_directions/F14-05_event-directions/backend.md",
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F14-05:1",
            "label": "GET /api/v1/events/{eventId}/directions — 길찾기",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/directions/controller/DirectionsController.java",
                "controller": "DirectionsController",
                "method": "getDirections",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/directions",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F14-05:2",
            "label": "GET /api/v1/events/{eventId}/attendees/distances — 참석자별 거리",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/directions/controller/DirectionsController.java",
                "controller": "DirectionsController",
                "method": "getAttendeeDistances",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/attendees/distances",
                "targetLine": 46,
                "methodLine": 47
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 2,
      "pendingReview": 0
    },
    {
      "id": "F14-06",
      "domain": "위치 & 길찾기",
      "name": "주소 변환과 장소 검색",
      "scenarioCount": 7,
      "scenarioSource": "상세 시나리오 문서",
      "scenarioPath": "business_logic/units/14_location_directions/F14-06_reverse-geocoding/scenarios.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/14_location_directions/F14-06_reverse-geocoding_prd.md",
      "scenarioDefinition": {
        "formal": true,
        "documentScenarioCount": 7
      },
      "trace": {
        "backendPath": "business_logic/units/14_location_directions/F14-06_reverse-geocoding/backend.md",
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F14-06:1",
            "label": "GET /api/v1/location/reverse-geocode — 좌표 → 주소",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/GeocodingController.java",
                "controller": "GeocodingController",
                "method": "reverseGeocode",
                "httpMethod": "GET",
                "httpPath": "/api/v1/location/reverse-geocode",
                "targetLine": 40,
                "methodLine": 41
              }
            ]
          },
          {
            "id": "F14-06:2",
            "label": "GET /api/v1/location/geocode — 주소 → 좌표",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/GeocodingController.java",
                "controller": "GeocodingController",
                "method": "geocode",
                "httpMethod": "GET",
                "httpPath": "/api/v1/location/geocode",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          },
          {
            "id": "F14-06:3",
            "label": "GET /api/v1/location/places — 장소 후보 검색",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/location/controller/GeocodingController.java",
                "controller": "GeocodingController",
                "method": "searchPlaces",
                "httpMethod": "GET",
                "httpPath": "/api/v1/location/places",
                "targetLine": 63,
                "methodLine": 64
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F15-01",
      "domain": "경고 & 징계",
      "name": "내 경고 현황과 원장",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-01_warning-overview-ledger_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-01_warning-overview-ledger_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F15-01:1",
            "label": "GET /api/v1/clubs/{clubId}/warnings/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "getMyMain",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/me",
                "targetLine": 60,
                "methodLine": 61
              }
            ]
          },
          {
            "id": "F15-01:2",
            "label": "GET /api/v1/clubs/{clubId}/warnings/me/ledger",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "getMyLedger",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/me/ledger",
                "targetLine": 74,
                "methodLine": 75
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 1,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": [
          "community_app/test/presentation/notification/notification_guidance_cards_test.dart"
        ]
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F15-02",
      "domain": "경고 & 징계",
      "name": "클럽 경고 제보와 본인 관리",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-02_report-submit-manage_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-02_report-submit-manage_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F15-02:1",
            "label": "POST /api/v1/clubs/{clubId}/warnings/reports",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "submitReport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/reports",
                "targetLine": 92,
                "methodLine": 93
              }
            ]
          },
          {
            "id": "F15-02:2",
            "label": "GET /api/v1/clubs/{clubId}/warnings/me/reports",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "getMyReports",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/me/reports",
                "targetLine": 108,
                "methodLine": 109
              }
            ]
          },
          {
            "id": "F15-02:3",
            "label": "POST /api/v1/clubs/{clubId}/warnings/reports/{reportId}/withdraw",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "withdrawReport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/reports/{reportId}/withdraw",
                "targetLine": 124,
                "methodLine": 125
              }
            ]
          },
          {
            "id": "F15-02:4",
            "label": "POST /api/v1/clubs/{clubId}/events/{eventId}/warning-reports",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningHostController.java",
                "controller": "WarningHostController",
                "method": "submitAttendanceReport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/warning-reports",
                "targetLine": 49,
                "methodLine": 50
              }
            ]
          },
          {
            "id": "F15-02:5",
            "label": "GET /api/v1/clubs/{clubId}/events/{eventId}/warning-reports",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningHostController.java",
                "controller": "WarningHostController",
                "method": "getMyAttendanceReports",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/warning-reports",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F15-03",
      "domain": "경고 & 징계",
      "name": "회원의 경고 이의제기",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-03_appeal_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-03_appeal_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F15-03:1",
            "label": "POST /api/v1/clubs/{clubId}/warnings/appeals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "submitAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/appeals",
                "targetLine": 159,
                "methodLine": 160
              }
            ]
          },
          {
            "id": "F15-03:2",
            "label": "GET /api/v1/clubs/{clubId}/warnings/me/appeals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "getMyAppeals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/me/appeals",
                "targetLine": 174,
                "methodLine": 175
              }
            ]
          },
          {
            "id": "F15-03:3",
            "label": "POST /api/v1/clubs/{clubId}/warnings/appeals/{appealId}/withdraw",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningMemberController.java",
                "controller": "WarningMemberController",
                "method": "withdrawAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/warnings/appeals/{appealId}/withdraw",
                "targetLine": 190,
                "methodLine": 191
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F15-04",
      "domain": "경고 & 징계",
      "name": "경고 정책과 패널티 유형 설정",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-04_policy-penalty-types_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-04_policy-penalty-types_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F15-04:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/config",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminPolicyController.java",
                "controller": "WarningAdminPolicyController",
                "method": "getConfig",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/config",
                "targetLine": 53,
                "methodLine": 54
              }
            ]
          },
          {
            "id": "F15-04:2",
            "label": "PUT /api/v1/admin/clubs/{clubId}/warnings/config",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminPolicyController.java",
                "controller": "WarningAdminPolicyController",
                "method": "modifyConfig",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/config",
                "targetLine": 65,
                "methodLine": 66
              }
            ]
          },
          {
            "id": "F15-04:3",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/config/preview",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminPolicyController.java",
                "controller": "WarningAdminPolicyController",
                "method": "previewConfig",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/config/preview",
                "targetLine": 81,
                "methodLine": 82
              }
            ]
          },
          {
            "id": "F15-04:4",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/penalty-types",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminPolicyController.java",
                "controller": "WarningAdminPolicyController",
                "method": "getPenaltyTypes",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/penalty-types",
                "targetLine": 94,
                "methodLine": 95
              }
            ]
          },
          {
            "id": "F15-04:5",
            "label": "PUT /api/v1/admin/clubs/{clubId}/warnings/penalty-types",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminPolicyController.java",
                "controller": "WarningAdminPolicyController",
                "method": "modifyPenaltyType",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/penalty-types",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          },
          {
            "id": "F15-04:6",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/penalty-type-catalog",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminPolicyController.java",
                "controller": "WarningAdminPolicyController",
                "method": "getPenaltyTypeCatalog",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/penalty-type-catalog",
                "targetLine": 122,
                "methodLine": 123
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F15-05",
      "domain": "경고 & 징계",
      "name": "클럽 경고 제보 심사",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-05_report-review_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-05_report-review_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F15-05:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/reports",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "searchReports",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/reports",
                "targetLine": 87,
                "methodLine": 88
              }
            ]
          },
          {
            "id": "F15-05:2",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "getReport",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}",
                "targetLine": 100,
                "methodLine": 101
              }
            ]
          },
          {
            "id": "F15-05:3",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/attachments/{fileId}/download-url",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "getReportAttachmentDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/attachments/{fileId}/download-url",
                "targetLine": 113,
                "methodLine": 114
              }
            ]
          },
          {
            "id": "F15-05:4",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/approve",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "approveReport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/approve",
                "targetLine": 128,
                "methodLine": 129
              }
            ]
          },
          {
            "id": "F15-05:5",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/reject",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "rejectReport",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/reject",
                "targetLine": 144,
                "methodLine": 145
              }
            ]
          },
          {
            "id": "F15-05:6",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/request-more-info",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "requestMoreInfo",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/reports/{reportId}/request-more-info",
                "targetLine": 160,
                "methodLine": 161
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F15-06",
      "domain": "경고 & 징계",
      "name": "경고 부여와 원장 조정",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-06_grant-ledger-adjust_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-06_grant-ledger-adjust_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F15-06:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/grantable-penalty-types",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "getGrantablePenaltyTypes",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/grantable-penalty-types",
                "targetLine": 180,
                "methodLine": 181
              }
            ]
          },
          {
            "id": "F15-06:2",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/grants",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "grant",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/grants",
                "targetLine": 193,
                "methodLine": 194
              }
            ]
          },
          {
            "id": "F15-06:3",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/ledger/{ledgerId}/mitigate",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "mitigate",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/ledger/{ledgerId}/mitigate",
                "targetLine": 213,
                "methodLine": 214
              }
            ]
          },
          {
            "id": "F15-06:4",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/ledger/{ledgerId}/reverse",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "reverse",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/ledger/{ledgerId}/reverse",
                "targetLine": 228,
                "methodLine": 229
              }
            ]
          },
          {
            "id": "F15-06:5",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/ledger/{ledgerId}/expire",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "expire",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/ledger/{ledgerId}/expire",
                "targetLine": 243,
                "methodLine": 244
              }
            ]
          },
          {
            "id": "F15-06:6",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/ledger/bulk-expire",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "bulkExpire",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/ledger/bulk-expire",
                "targetLine": 258,
                "methodLine": 259
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F15-07",
      "domain": "경고 & 징계",
      "name": "경고 이의제기 처리와 재제출 허용",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-07_appeal-resolve_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-07_appeal-resolve_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F15-07:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/appeals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "searchAppeals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/appeals",
                "targetLine": 276,
                "methodLine": 277
              }
            ]
          },
          {
            "id": "F15-07:2",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/appeals/{appealId}/resolve",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "resolveAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/appeals/{appealId}/resolve",
                "targetLine": 289,
                "methodLine": 290
              }
            ]
          },
          {
            "id": "F15-07:3",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/appeals/{appealId}/allow-resubmit",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "allowResubmit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/appeals/{appealId}/allow-resubmit",
                "targetLine": 305,
                "methodLine": 306
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F15-08",
      "domain": "경고 & 징계",
      "name": "클럽·플랫폼 제재와 계정 제한",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-08_sanction-enforcement_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-08_sanction-enforcement_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 9,
        "verified": 9,
        "retired": 0,
        "entries": [
          {
            "id": "F15-08:1",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/sanctions/notice",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "applyNotice",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/sanctions/notice",
                "targetLine": 328,
                "methodLine": 329
              }
            ]
          },
          {
            "id": "F15-08:2",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/sanctions/event-apply-restrict",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "applyEventRestrict",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/sanctions/event-apply-restrict",
                "targetLine": 345,
                "methodLine": 346
              }
            ]
          },
          {
            "id": "F15-08:3",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/sanctions/role-restrict",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "applyRoleRestrict",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/sanctions/role-restrict",
                "targetLine": 362,
                "methodLine": 363
              }
            ]
          },
          {
            "id": "F15-08:4",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/sanctions/forced-remove",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "applyForcedRemove",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/sanctions/forced-remove",
                "targetLine": 379,
                "methodLine": 380
              }
            ]
          },
          {
            "id": "F15-08:5",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/sanctions/{sanctionId}/forced-remove/retry",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "retryForcedRemove",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/sanctions/{sanctionId}/forced-remove/retry",
                "targetLine": 396,
                "methodLine": 397
              }
            ]
          },
          {
            "id": "F15-08:6",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/sanctions/{sanctionId}/revoke",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "revokeSanction",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/sanctions/{sanctionId}/revoke",
                "targetLine": 417,
                "methodLine": 418
              }
            ]
          },
          {
            "id": "F15-08:7",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/members/{memberId}/manual-lock",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "manualLock",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/members/{memberId}/manual-lock",
                "targetLine": 433,
                "methodLine": 434
              }
            ]
          },
          {
            "id": "F15-08:8",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/members/{memberId}/manual-unlock",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminActionController.java",
                "controller": "WarningAdminActionController",
                "method": "manualUnlock",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/members/{memberId}/manual-unlock",
                "targetLine": 452,
                "methodLine": 453
              }
            ]
          },
          {
            "id": "F15-08:9",
            "label": "GET /api/v1/users/me/sanctions",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/UserSanctionController.java",
                "controller": "UserSanctionController",
                "method": "getMySanctions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/sanctions",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F15-09",
      "domain": "경고 & 징계",
      "name": "검토 큐·대시보드·통계와 감사 로그",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/15_warning/F15-09_queue-dashboard-audit_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/15_warning/F15-09_queue-dashboard-audit_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F15-09:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/queue",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "searchQueue",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/queue",
                "targetLine": 59,
                "methodLine": 60
              }
            ]
          },
          {
            "id": "F15-09:2",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/queue/{queueId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "getQueueItem",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/queue/{queueId}",
                "targetLine": 73,
                "methodLine": 74
              }
            ]
          },
          {
            "id": "F15-09:3",
            "label": "POST /api/v1/admin/clubs/{clubId}/warnings/queue/{queueId}/process",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "processQueueItem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/queue/{queueId}/process",
                "targetLine": 89,
                "methodLine": 90
              }
            ]
          },
          {
            "id": "F15-09:4",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/dashboard",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "getDashboard",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/dashboard",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          },
          {
            "id": "F15-09:5",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/members/{memberId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "getAdminMemberDetail",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/members/{memberId}",
                "targetLine": 124,
                "methodLine": 125
              }
            ]
          },
          {
            "id": "F15-09:6",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/review-targets",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "getReviewTargets",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/review-targets",
                "targetLine": 139,
                "methodLine": 140
              }
            ]
          },
          {
            "id": "F15-09:7",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/audit-logs",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "searchAuditLogs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/audit-logs",
                "targetLine": 155,
                "methodLine": 156
              }
            ]
          },
          {
            "id": "F15-09:8",
            "label": "GET /api/v1/admin/clubs/{clubId}/warnings/statistics",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/warning/controller/WarningAdminQueueController.java",
                "controller": "WarningAdminQueueController",
                "method": "getStatistics",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/warnings/statistics",
                "targetLine": 170,
                "methodLine": 171
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-01",
      "domain": "마일리지",
      "name": "내 마일리지·원장·월간 영수증",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-01_my-mileage-main_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-01_my-mileage-main_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F16-01:1",
            "label": "GET /api/v1/clubs/{clubId}/mileage/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getMyMileage",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/me",
                "targetLine": 51,
                "methodLine": 52
              }
            ]
          },
          {
            "id": "F16-01:2",
            "label": "GET /api/v1/clubs/{clubId}/mileage/me/ledger",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getMyLedger",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/me/ledger",
                "targetLine": 77,
                "methodLine": 78
              }
            ]
          },
          {
            "id": "F16-01:3",
            "label": "GET /api/v1/clubs/{clubId}/mileage/me/receipts/{year}/{month}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getMyMonthlyReceipt",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/me/receipts/{year}/{month}",
                "targetLine": 63,
                "methodLine": 64
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-02",
      "domain": "마일리지",
      "name": "등급·배지·랭킹·프로필 카드",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-02_grade-badge-ranking_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-02_grade-badge-ranking_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F16-02:1",
            "label": "GET /api/v1/clubs/{clubId}/mileage/grades",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getGrades",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/grades",
                "targetLine": 127,
                "methodLine": 128
              }
            ]
          },
          {
            "id": "F16-02:2",
            "label": "GET /api/v1/clubs/{clubId}/mileage/badges",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getBadgeDefinitions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/badges",
                "targetLine": 149,
                "methodLine": 150
              }
            ]
          },
          {
            "id": "F16-02:3",
            "label": "GET /api/v1/clubs/{clubId}/mileage/me/grade-history",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getMyGradeHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/me/grade-history",
                "targetLine": 89,
                "methodLine": 90
              }
            ]
          },
          {
            "id": "F16-02:4",
            "label": "GET /api/v1/clubs/{clubId}/mileage/ranking",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getRanking",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/ranking",
                "targetLine": 102,
                "methodLine": 103
              }
            ]
          },
          {
            "id": "F16-02:5",
            "label": "GET /api/v1/clubs/{clubId}/mileage/members/{memberId}/profile-card",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageMemberController.java",
                "controller": "MileageMemberController",
                "method": "getMemberProfileCard",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/members/{memberId}/profile-card",
                "targetLine": 115,
                "methodLine": 116
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-03",
      "domain": "마일리지",
      "name": "시즌 조회·순위 확정·재시도",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-03_season_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-03_season_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F16-03:1",
            "label": "GET /api/v1/clubs/{clubId}/mileage/seasons",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageSeasonController.java",
                "controller": "MileageSeasonController",
                "method": "searchSeasons",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/seasons",
                "targetLine": 55,
                "methodLine": 56
              }
            ]
          },
          {
            "id": "F16-03:2",
            "label": "GET /api/v1/clubs/{clubId}/mileage/seasons/{seasonId}/ranking",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageSeasonController.java",
                "controller": "MileageSeasonController",
                "method": "getSeasonRanking",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/seasons/{seasonId}/ranking",
                "targetLine": 68,
                "methodLine": 69
              }
            ]
          },
          {
            "id": "F16-03:3",
            "label": "GET /api/v1/clubs/{clubId}/mileage/seasons/{seasonId}/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageSeasonController.java",
                "controller": "MileageSeasonController",
                "method": "getMySeasonSnapshot",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/seasons/{seasonId}/me",
                "targetLine": 82,
                "methodLine": 83
              }
            ]
          },
          {
            "id": "F16-03:4",
            "label": "POST /api/v1/clubs/{clubId}/mileage/seasons/{seasonId}/close-retry",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageSeasonController.java",
                "controller": "MileageSeasonController",
                "method": "retryClose",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/mileage/seasons/{seasonId}/close-retry",
                "targetLine": 98,
                "methodLine": 100
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-04",
      "domain": "마일리지",
      "name": "마일리지 제도 설정·변경 미리보기",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-04_policy-config_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-04_policy-config_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F16-04:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/config",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getConfig",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/config",
                "targetLine": 100,
                "methodLine": 101
              }
            ]
          },
          {
            "id": "F16-04:2",
            "label": "PUT /api/v1/admin/clubs/{clubId}/mileage/config",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "modifyConfig",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/config",
                "targetLine": 112,
                "methodLine": 113
              }
            ]
          },
          {
            "id": "F16-04:3",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/config/preview",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getConfigPreview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/config/preview",
                "targetLine": 126,
                "methodLine": 127
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-05",
      "domain": "마일리지",
      "name": "적립 규칙·등급·배지·차감 사유·시즌 관리",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-05_policy-presets_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-05_policy-presets_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 20,
        "verified": 20,
        "retired": 0,
        "entries": [
          {
            "id": "F16-05:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/earning-rules",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getEarningRules",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/earning-rules",
                "targetLine": 150,
                "methodLine": 151
              }
            ]
          },
          {
            "id": "F16-05:2",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/earning-rules",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "addEarningRule",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/earning-rules",
                "targetLine": 162,
                "methodLine": 163
              }
            ]
          },
          {
            "id": "F16-05:3",
            "label": "PUT /api/v1/admin/clubs/{clubId}/mileage/earning-rules/{ruleId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "modifyEarningRule",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/earning-rules/{ruleId}",
                "targetLine": 177,
                "methodLine": 178
              }
            ]
          },
          {
            "id": "F16-05:4",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/grades",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getGrades",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grades",
                "targetLine": 193,
                "methodLine": 194
              }
            ]
          },
          {
            "id": "F16-05:5",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/grades",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "addGrade",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grades",
                "targetLine": 205,
                "methodLine": 206
              }
            ]
          },
          {
            "id": "F16-05:6",
            "label": "PUT /api/v1/admin/clubs/{clubId}/mileage/grades/{gradeId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "modifyGrade",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grades/{gradeId}",
                "targetLine": 220,
                "methodLine": 221
              }
            ]
          },
          {
            "id": "F16-05:7",
            "label": "DELETE /api/v1/admin/clubs/{clubId}/mileage/grades/{gradeId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "deleteGrade",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grades/{gradeId}",
                "targetLine": 251,
                "methodLine": 252
              }
            ]
          },
          {
            "id": "F16-05:8",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/grades/recalculate",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "recalculateGrades",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grades/recalculate",
                "targetLine": 235,
                "methodLine": 236
              }
            ]
          },
          {
            "id": "F16-05:9",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/badges",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getBadgeDefinitions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/badges",
                "targetLine": 273,
                "methodLine": 274
              }
            ]
          },
          {
            "id": "F16-05:10",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/badges",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "addBadgeDefinition",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/badges",
                "targetLine": 286,
                "methodLine": 287
              }
            ]
          },
          {
            "id": "F16-05:11",
            "label": "PUT /api/v1/admin/clubs/{clubId}/mileage/badges/{badgeDefId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "modifyBadgeDefinition",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/badges/{badgeDefId}",
                "targetLine": 306,
                "methodLine": 307
              }
            ]
          },
          {
            "id": "F16-05:12",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/redemption-presets",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getRedemptionPresets",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemption-presets",
                "targetLine": 323,
                "methodLine": 324
              }
            ]
          },
          {
            "id": "F16-05:13",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/redemption-presets/active",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getActiveRedemptionPresets",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemption-presets/active",
                "targetLine": 335,
                "methodLine": 336
              }
            ]
          },
          {
            "id": "F16-05:14",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/redemption-presets",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "addRedemptionPreset",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemption-presets",
                "targetLine": 348,
                "methodLine": 349
              }
            ]
          },
          {
            "id": "F16-05:15",
            "label": "PUT /api/v1/admin/clubs/{clubId}/mileage/redemption-presets/{presetId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "modifyRedemptionPreset",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemption-presets/{presetId}",
                "targetLine": 368,
                "methodLine": 369
              }
            ]
          },
          {
            "id": "F16-05:16",
            "label": "DELETE /api/v1/admin/clubs/{clubId}/mileage/redemption-presets/{presetId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "deactivateRedemptionPreset",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemption-presets/{presetId}",
                "targetLine": 383,
                "methodLine": 384
              }
            ]
          },
          {
            "id": "F16-05:17",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/seasons",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "getSeasons",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/seasons",
                "targetLine": 401,
                "methodLine": 403
              }
            ]
          },
          {
            "id": "F16-05:18",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/seasons",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "addSeason",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/seasons",
                "targetLine": 415,
                "methodLine": 417
              }
            ]
          },
          {
            "id": "F16-05:19",
            "label": "PUT /api/v1/admin/clubs/{clubId}/mileage/seasons/{seasonId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "modifySeason",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/seasons/{seasonId}",
                "targetLine": 432,
                "methodLine": 434
              }
            ]
          },
          {
            "id": "F16-05:20",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/seasons/{seasonId}/close",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminPolicyController.java",
                "controller": "MileageAdminPolicyController",
                "method": "closeSeason",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/seasons/{seasonId}/close",
                "targetLine": 466,
                "methodLine": 468
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-06",
      "domain": "마일리지",
      "name": "마일리지 적립·차감·정정·배지 집행",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-06_grant-redeem-reverse_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-06_grant-redeem-reverse_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 8,
        "verified": 8,
        "retired": 0,
        "entries": [
          {
            "id": "F16-06:1",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/grants",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "grant",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grants",
                "targetLine": 71,
                "methodLine": 72
              }
            ]
          },
          {
            "id": "F16-06:2",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/grants/bulk",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "grantBulk",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/grants/bulk",
                "targetLine": 90,
                "methodLine": 91
              }
            ]
          },
          {
            "id": "F16-06:3",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/redemptions",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "redeem",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemptions",
                "targetLine": 111,
                "methodLine": 112
              }
            ]
          },
          {
            "id": "F16-06:4",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/redemptions/bulk",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "redeemBulk",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/redemptions/bulk",
                "targetLine": 129,
                "methodLine": 130
              }
            ]
          },
          {
            "id": "F16-06:5",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/ledger/{ledgerId}/reverse",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "reverseLedger",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/ledger/{ledgerId}/reverse",
                "targetLine": 149,
                "methodLine": 150
              }
            ]
          },
          {
            "id": "F16-06:6",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/badges/{badgeDefId}/awards",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "awardBadge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/badges/{badgeDefId}/awards",
                "targetLine": 169,
                "methodLine": 170
              }
            ]
          },
          {
            "id": "F16-06:7",
            "label": "DELETE /api/v1/admin/clubs/{clubId}/mileage/badge-awards/{awardId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "revokeBadge",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/badge-awards/{awardId}",
                "targetLine": 187,
                "methodLine": 188
              }
            ]
          },
          {
            "id": "F16-06:8",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/batches/{batchId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminActionController.java",
                "controller": "MileageAdminActionController",
                "method": "getBatchResult",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/batches/{batchId}",
                "targetLine": 205,
                "methodLine": 206
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-07",
      "domain": "마일리지",
      "name": "호스트 적립 제안·승인·반려",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-07_host-proposal_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-07_host-proposal_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F16-07:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/host-proposals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "searchHostProposals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/host-proposals",
                "targetLine": 202,
                "methodLine": 203
              }
            ]
          },
          {
            "id": "F16-07:2",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/host-proposals/{proposalId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "getHostProposal",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/host-proposals/{proposalId}",
                "targetLine": 214,
                "methodLine": 215
              }
            ]
          },
          {
            "id": "F16-07:3",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/host-proposals/{proposalId}/approve",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "approveHostProposal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/host-proposals/{proposalId}/approve",
                "targetLine": 231,
                "methodLine": 232
              }
            ]
          },
          {
            "id": "F16-07:4",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/host-proposals/{proposalId}/reject",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "rejectHostProposal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/host-proposals/{proposalId}/reject",
                "targetLine": 247,
                "methodLine": 248
              }
            ]
          },
          {
            "id": "F16-07:5",
            "label": "POST /api/v1/clubs/{clubId}/events/{eventId}/mileage-proposals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageHostController.java",
                "controller": "MileageHostController",
                "method": "submitProposal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/mileage-proposals",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          },
          {
            "id": "F16-07:6",
            "label": "GET /api/v1/clubs/{clubId}/events/{eventId}/mileage-proposals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageHostController.java",
                "controller": "MileageHostController",
                "method": "getMyProposals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/clubs/{clubId}/events/{eventId}/mileage-proposals",
                "targetLine": 60,
                "methodLine": 61
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F16-08",
      "domain": "마일리지",
      "name": "검토 대기열·대시보드·감사 기록",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/16_mileage/F16-08_review-queue-dashboard_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/16_mileage/F16-08_review-queue-dashboard_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 11,
        "verified": 11,
        "retired": 0,
        "entries": [
          {
            "id": "F16-08:1",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/my-permissions",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "getMyConsolePermissions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/my-permissions",
                "targetLine": 83,
                "methodLine": 84
              }
            ]
          },
          {
            "id": "F16-08:2",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/queue",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "searchQueue",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/queue",
                "targetLine": 97,
                "methodLine": 98
              }
            ]
          },
          {
            "id": "F16-08:3",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "getQueueItem",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}",
                "targetLine": 109,
                "methodLine": 110
              }
            ]
          },
          {
            "id": "F16-08:4",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/process",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "processQueue",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/process",
                "targetLine": 122,
                "methodLine": 123
              }
            ]
          },
          {
            "id": "F16-08:5",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/repeated-manual-decision",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "decideRepeatedManual",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/repeated-manual-decision",
                "targetLine": 145,
                "methodLine": 147
              }
            ]
          },
          {
            "id": "F16-08:6",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/auto-revert/retry",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "retryAutoRevert",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/auto-revert/retry",
                "targetLine": 167,
                "methodLine": 168
              }
            ]
          },
          {
            "id": "F16-08:7",
            "label": "POST /api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/auto-revert/close",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "closeAutoRevert",
                "httpMethod": "POST",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/queue/{queueId}/auto-revert/close",
                "targetLine": 185,
                "methodLine": 186
              }
            ]
          },
          {
            "id": "F16-08:8",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/dashboard",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "getDashboard",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/dashboard",
                "targetLine": 287,
                "methodLine": 288
              }
            ]
          },
          {
            "id": "F16-08:9",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/members/{memberId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "getMemberDetail",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/members/{memberId}",
                "targetLine": 298,
                "methodLine": 299
              }
            ]
          },
          {
            "id": "F16-08:10",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/members/{memberId}/grade-history",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "getMemberGradeHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/members/{memberId}/grade-history",
                "targetLine": 310,
                "methodLine": 311
              }
            ]
          },
          {
            "id": "F16-08:11",
            "label": "GET /api/v1/admin/clubs/{clubId}/mileage/audit-logs",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/mileage/controller/MileageAdminQueueController.java",
                "controller": "MileageAdminQueueController",
                "method": "searchAuditLogs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/admin/clubs/{clubId}/mileage/audit-logs",
                "targetLine": 327,
                "methodLine": 328
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-01",
      "domain": "정기모임",
      "name": "정기모임 발견·운영·참여 목록",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-01_regular-meeting-discovery_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-01_regular-meeting-discovery_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F17-01:1",
            "label": "GET /api/v1/regular-meetings",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "search",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings",
                "targetLine": 165,
                "methodLine": 166
              }
            ]
          },
          {
            "id": "F17-01:2",
            "label": "GET /api/v1/regular-meetings/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "myMeetings",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/me",
                "targetLine": 189,
                "methodLine": 190
              }
            ]
          },
          {
            "id": "F17-01:3",
            "label": "GET /api/v1/regular-meetings/me/enrolled",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "myEnrolledMeetings",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/me/enrolled",
                "targetLine": 201,
                "methodLine": 202
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-02",
      "domain": "정기모임",
      "name": "정기모임 상세·참여 상태·회차 정보",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-02_regular-meeting-detail_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-02_regular-meeting-detail_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 7,
        "verified": 7,
        "retired": 0,
        "entries": [
          {
            "id": "F17-02:1",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "get",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}",
                "targetLine": 152,
                "methodLine": 153
              }
            ]
          },
          {
            "id": "F17-02:2",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/events",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "sessions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events",
                "targetLine": 465,
                "methodLine": 466
              }
            ]
          },
          {
            "id": "F17-02:3",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/members/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "myMembership",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/members/me",
                "targetLine": 575,
                "methodLine": 576
              }
            ]
          },
          {
            "id": "F17-02:4",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/host-card",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "hostCard",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/host-card",
                "targetLine": 177,
                "methodLine": 178
              }
            ]
          },
          {
            "id": "F17-02:5",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/content",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingContentController.java",
                "controller": "RegularMeetingContentController",
                "method": "content",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/content",
                "targetLine": 31,
                "methodLine": 32
              }
            ]
          },
          {
            "id": "F17-02:6",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/preparation",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingContentController.java",
                "controller": "RegularMeetingContentController",
                "method": "preparation",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/preparation",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          },
          {
            "id": "F17-02:7",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/reviews",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingReviewController.java",
                "controller": "RegularMeetingReviewController",
                "method": "reviews",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/reviews",
                "targetLine": 31,
                "methodLine": 32
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-03",
      "domain": "정기모임",
      "name": "정기모임 생성·기본 정보 수정",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-03_regular-meeting-creation_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-03_regular-meeting-creation_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F17-03:1",
            "label": "POST /api/v1/regular-meetings",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "add",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings",
                "targetLine": 113,
                "methodLine": 114
              }
            ]
          },
          {
            "id": "F17-03:2",
            "label": "POST /api/v1/regular-meetings/from-event/{eventId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "addFromEvent",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/from-event/{eventId}",
                "targetLine": 132,
                "methodLine": 133
              }
            ]
          },
          {
            "id": "F17-03:3",
            "label": "PATCH /api/v1/regular-meetings/{regularMeetingId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "modify",
                "httpMethod": "PATCH",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}",
                "targetLine": 214,
                "methodLine": 215
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-04",
      "domain": "정기모임",
      "name": "정기모임 공개·종료·취소·호스트 변경",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-04_regular-meeting-lifecycle_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-04_regular-meeting-lifecycle_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F17-04:1",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/publish",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "publish",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/publish",
                "targetLine": 271,
                "methodLine": 272
              }
            ]
          },
          {
            "id": "F17-04:2",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/close",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "close",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/close",
                "targetLine": 286,
                "methodLine": 287
              }
            ]
          },
          {
            "id": "F17-04:3",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/cancel",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "cancel",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/cancel",
                "targetLine": 333,
                "methodLine": 334
              }
            ]
          },
          {
            "id": "F17-04:4",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/reopen",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "reopen",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/reopen",
                "targetLine": 408,
                "methodLine": 409
              }
            ]
          },
          {
            "id": "F17-04:5",
            "label": "PUT /api/v1/regular-meetings/{regularMeetingId}/place",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "changePlace",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/place",
                "targetLine": 227,
                "methodLine": 228
              }
            ]
          },
          {
            "id": "F17-04:6",
            "label": "PUT /api/v1/regular-meetings/{regularMeetingId}/mid-join",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "changeMidJoin",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/mid-join",
                "targetLine": 254,
                "methodLine": 255
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-05",
      "domain": "정기모임",
      "name": "정기모임 회차 생성·반복·대체·취소",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-05_regular-meeting-sessions_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-05_regular-meeting-sessions_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F17-05:1",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/events",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "addSession",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events",
                "targetLine": 425,
                "methodLine": 426
              }
            ]
          },
          {
            "id": "F17-05:2",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/events/generate",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "generateSessions",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events/generate",
                "targetLine": 445,
                "methodLine": 446
              }
            ]
          },
          {
            "id": "F17-05:3",
            "label": "DELETE /api/v1/regular-meetings/{regularMeetingId}/events/{eventId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "cancelSession",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events/{eventId}",
                "targetLine": 483,
                "methodLine": 484
              }
            ]
          },
          {
            "id": "F17-05:4",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/replace",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "replaceSession",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/replace",
                "targetLine": 499,
                "methodLine": 500
              }
            ]
          },
          {
            "id": "F17-05:5",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/events",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "sessions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events",
                "targetLine": 465,
                "methodLine": 466
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-06",
      "domain": "정기모임",
      "name": "정기모임 등록·승인·대기·취소",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-06_regular-meeting-enrollment_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-06_regular-meeting-enrollment_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 7,
        "verified": 7,
        "retired": 0,
        "entries": [
          {
            "id": "F17-06:1",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/enroll",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "enroll",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/enroll",
                "targetLine": 522,
                "methodLine": 523
              }
            ]
          },
          {
            "id": "F17-06:2",
            "label": "DELETE /api/v1/regular-meetings/{regularMeetingId}/enroll",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "cancelEnrollment",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/enroll",
                "targetLine": 537,
                "methodLine": 538
              }
            ]
          },
          {
            "id": "F17-06:3",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/members",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "members",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/members",
                "targetLine": 560,
                "methodLine": 561
              }
            ]
          },
          {
            "id": "F17-06:4",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/members/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "myMembership",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/members/me",
                "targetLine": 575,
                "methodLine": 576
              }
            ]
          },
          {
            "id": "F17-06:5",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/members/{memberId}/approve",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "approveEnrollment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/members/{memberId}/approve",
                "targetLine": 593,
                "methodLine": 594
              }
            ]
          },
          {
            "id": "F17-06:6",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/members/{memberId}/reject",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "rejectEnrollment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/members/{memberId}/reject",
                "targetLine": 607,
                "methodLine": 608
              }
            ]
          },
          {
            "id": "F17-06:7",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/members/{memberId}/remove-withdrawn",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "removeWithdrawnMember",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/members/{memberId}/remove-withdrawn",
                "targetLine": 621,
                "methodLine": 622
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-07",
      "domain": "정기모임",
      "name": "정기모임 회비 납부·입금 확인",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-07_regular-meeting-payment_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-07_regular-meeting-payment_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 11,
        "verified": 11,
        "retired": 0,
        "entries": [
          {
            "id": "F17-07:1",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/pay",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "pay",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/pay",
                "targetLine": 665,
                "methodLine": 667
              }
            ]
          },
          {
            "id": "F17-07:2",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/payment/bank-instructions",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "bankInstructions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/bank-instructions",
                "targetLine": 686,
                "methodLine": 689
              }
            ]
          },
          {
            "id": "F17-07:3",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/bind-account",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "bindHostBankAccount",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/bind-account",
                "targetLine": 701,
                "methodLine": 704
              }
            ]
          },
          {
            "id": "F17-07:4",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/payment/queue",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "paymentQueue",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/queue",
                "targetLine": 715,
                "methodLine": 718
              }
            ]
          },
          {
            "id": "F17-07:5",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/payment/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "myPayment",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/me",
                "targetLine": 744,
                "methodLine": 747
              }
            ]
          },
          {
            "id": "F17-07:6",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "payment",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}",
                "targetLine": 773,
                "methodLine": 776
              }
            ]
          },
          {
            "id": "F17-07:7",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/confirm",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "confirmPayment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/confirm",
                "targetLine": 805,
                "methodLine": 808
              }
            ]
          },
          {
            "id": "F17-07:8",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/reject",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "rejectPayment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/reject",
                "targetLine": 840,
                "methodLine": 843
              }
            ]
          },
          {
            "id": "F17-07:9",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/undo-confirm",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "undoConfirmPayment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/undo-confirm",
                "targetLine": 823,
                "methodLine": 825
              }
            ]
          },
          {
            "id": "F17-07:10",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/deposit-received",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "confirmLateDeposit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/deposit-received",
                "targetLine": 913,
                "methodLine": 916
              }
            ]
          },
          {
            "id": "F17-07:11",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/undo-deposit-received",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "undoLateDeposit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/undo-deposit-received",
                "targetLine": 932,
                "methodLine": 934
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "partial",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-08",
      "domain": "정기모임",
      "name": "정기모임 환불·증빙·실패 복구",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-08_regular-meeting-refund_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-08_regular-meeting-refund_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F17-08:1",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/refund-confirm",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "confirmRefund",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/refund-confirm",
                "targetLine": 878,
                "methodLine": 881
              }
            ]
          },
          {
            "id": "F17-08:2",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/payment/refunds",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "refundedPayments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/refunds",
                "targetLine": 758,
                "methodLine": 761
              }
            ]
          },
          {
            "id": "F17-08:3",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/refund-evidence/{fileId}/download-url",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "refundEvidenceDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/payment/{paymentId}/refund-evidence/{fileId}/download-url",
                "targetLine": 788,
                "methodLine": 791
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-09",
      "domain": "정기모임",
      "name": "정기모임 출석 확정·노쇼·등록 박탈",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-09_regular-meeting-attendance_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-09_regular-meeting-attendance_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F17-09:1",
            "label": "POST /api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/finalize",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "finalizeSession",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/finalize",
                "targetLine": 994,
                "methodLine": 995
              }
            ]
          },
          {
            "id": "F17-09:2",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/finalize-preview",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "finalizePreview",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/events/{eventId}/finalize-preview",
                "targetLine": 1025,
                "methodLine": 1026
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F17-10",
      "domain": "정기모임",
      "name": "정기모임 수익 정산·보류·조회",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-10_regular-meeting-settlement_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/17_regular_meeting/F17-10_regular-meeting-settlement_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F17-10:1",
            "label": "GET /api/v1/regular-meetings/{regularMeetingId}/settlement",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/regularmeeting/controller/RegularMeetingController.java",
                "controller": "RegularMeetingController",
                "method": "settlement",
                "httpMethod": "GET",
                "httpPath": "/api/v1/regular-meetings/{regularMeetingId}/settlement",
                "targetLine": 1067,
                "methodLine": 1068
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F18-01",
      "domain": "분쟁 해결",
      "name": "통합 분쟁 조회·당사자 대화·종결 경계",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-01_unified-dispute-case_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-01_unified-dispute-case_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 9,
        "verified": 9,
        "retired": 0,
        "entries": [
          {
            "id": "F18-01:1",
            "label": "GET /api/v1/me/dispute-cases",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getMyCases",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/dispute-cases",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          },
          {
            "id": "F18-01:2",
            "label": "GET /api/v1/host/dispute-cases",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getHostCases",
                "httpMethod": "GET",
                "httpPath": "/api/v1/host/dispute-cases",
                "targetLine": 95,
                "methodLine": 96
              }
            ]
          },
          {
            "id": "F18-01:3",
            "label": "GET /api/v1/me/dispute-cases/{caseId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getMyCaseDetail",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}",
                "targetLine": 83,
                "methodLine": 84
              }
            ]
          },
          {
            "id": "F18-01:4",
            "label": "GET /api/v1/host/dispute-cases/{caseId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getHostCaseDetail",
                "httpMethod": "GET",
                "httpPath": "/api/v1/host/dispute-cases/{caseId}",
                "targetLine": 107,
                "methodLine": 108
              }
            ]
          },
          {
            "id": "F18-01:5",
            "label": "POST /api/v1/me/dispute-cases/{caseId}/consent-close",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCasePartyController.java",
                "controller": "DisputeCasePartyController",
                "method": "consentToClose",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/consent-close",
                "targetLine": 58,
                "methodLine": 59
              }
            ]
          },
          {
            "id": "F18-01:6",
            "label": "POST /api/v1/me/dispute-cases/{caseId}/acknowledge",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCasePartyController.java",
                "controller": "DisputeCasePartyController",
                "method": "acknowledgeOutcome",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/acknowledge",
                "targetLine": 71,
                "methodLine": 72
              }
            ]
          },
          {
            "id": "F18-01:7",
            "label": "POST /api/v1/me/dispute-cases/{caseId}/escalate",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCasePartyController.java",
                "controller": "DisputeCasePartyController",
                "method": "escalate",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/escalate",
                "targetLine": 84,
                "methodLine": 85
              }
            ]
          },
          {
            "id": "F18-01:8",
            "label": "GET /api/v1/me/dispute-cases/{caseId}/messages",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCasePartyController.java",
                "controller": "DisputeCasePartyController",
                "method": "getMessages",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/messages",
                "targetLine": 114,
                "methodLine": 115
              }
            ]
          },
          {
            "id": "F18-01:9",
            "label": "POST /api/v1/me/dispute-cases/{caseId}/messages",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCasePartyController.java",
                "controller": "DisputeCasePartyController",
                "method": "addMessage",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/messages",
                "targetLine": 141,
                "methodLine": 142
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F18-02",
      "domain": "분쟁 해결",
      "name": "사용자 분쟁 접수·출처 연결·초안 복구",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-02_dispute-create_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-02_dispute-create_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F18-02:1",
            "label": "POST /api/v1/me/dispute-cases",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "addMyDispute",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases",
                "targetLine": 70,
                "methodLine": 71
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F18-03",
      "domain": "분쟁 해결",
      "name": "분쟁 이의 접수·공개 조건·철회",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-03_dispute-appeal_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-03_dispute-appeal_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F18-03:1",
            "label": "GET /api/v1/me/dispute-cases/{caseId}/appeals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getMyAppeals",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/appeals",
                "targetLine": 147,
                "methodLine": 148
              }
            ]
          },
          {
            "id": "F18-03:2",
            "label": "POST /api/v1/me/dispute-cases/{caseId}/appeals",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "addAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/appeals",
                "targetLine": 160,
                "methodLine": 161
              }
            ]
          },
          {
            "id": "F18-03:3",
            "label": "POST /api/v1/me/dispute-cases/{caseId}/appeals/{appealId}/withdraw",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "withdrawAppeal",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/appeals/{appealId}/withdraw",
                "targetLine": 174,
                "methodLine": 175
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F18-04",
      "domain": "분쟁 해결",
      "name": "분쟁 증거 열람·보존·파일 정리",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-04_evidence-visibility_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-04_evidence-visibility_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F18-04:1",
            "label": "GET /api/v1/me/dispute-cases/{caseId}/evidence/{fileId}/download-url",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getMyCaseEvidenceDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/evidence/{fileId}/download-url",
                "targetLine": 119,
                "methodLine": 120
              }
            ]
          },
          {
            "id": "F18-04:2",
            "label": "GET /api/v1/host/dispute-cases/{caseId}/evidence/{fileId}/download-url",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCaseController.java",
                "controller": "DisputeCaseController",
                "method": "getHostCaseEvidenceDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/host/dispute-cases/{caseId}/evidence/{fileId}/download-url",
                "targetLine": 133,
                "methodLine": 134
              }
            ]
          },
          {
            "id": "F18-04:3",
            "label": "GET /api/v1/me/dispute-cases/{caseId}/messages/{messageId}/attachments/{fileId}/download-url",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/dispute/controller/DisputeCasePartyController.java",
                "controller": "DisputeCasePartyController",
                "method": "getMessageAttachmentDownloadUrl",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/dispute-cases/{caseId}/messages/{messageId}/attachments/{fileId}/download-url",
                "targetLine": 156,
                "methodLine": 157
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F18-05",
      "domain": "분쟁 해결",
      "name": "호스트 처리함·아홉 출처·업무 이동",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-05_host-inbox_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/18_dispute_resolution/F18-05_host-inbox_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F18-05:1",
            "label": "GET /api/v1/host/inbox",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/controller/HostInboxController.java",
                "controller": "HostInboxController",
                "method": "getInbox",
                "httpMethod": "GET",
                "httpPath": "/api/v1/host/inbox",
                "targetLine": 39,
                "methodLine": 40
              }
            ]
          },
          {
            "id": "F18-05:2",
            "label": "GET /api/v1/host/inbox/stats",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/host/controller/HostInboxController.java",
                "controller": "HostInboxController",
                "method": "getStats",
                "httpMethod": "GET",
                "httpPath": "/api/v1/host/inbox/stats",
                "targetLine": 51,
                "methodLine": 52
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F19-01",
      "domain": "관심인",
      "name": "관심인 등록·해제·한도",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/19_favorite/F19-01_favorite-manage_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/19_favorite/F19-01_favorite-manage_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F19-01:1",
            "label": "POST /api/v1/favorites — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/FavoriteController.java",
                "controller": "FavoriteController",
                "method": "addFavorite",
                "httpMethod": "POST",
                "httpPath": "/api/v1/favorites",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          },
          {
            "id": "F19-01:2",
            "label": "GET /api/v1/favorites — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/FavoriteController.java",
                "controller": "FavoriteController",
                "method": "getFavorites",
                "httpMethod": "GET",
                "httpPath": "/api/v1/favorites",
                "targetLine": 46,
                "methodLine": 47
              }
            ]
          },
          {
            "id": "F19-01:3",
            "label": "DELETE /api/v1/favorites/{targetUserId} — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/FavoriteController.java",
                "controller": "FavoriteController",
                "method": "deleteFavorite",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/favorites/{targetUserId}",
                "targetLine": 57,
                "methodLine": 58
              }
            ]
          },
          {
            "id": "F19-01:4",
            "label": "GET /api/v1/favorites/limit — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/FavoriteController.java",
                "controller": "FavoriteController",
                "method": "getLimit",
                "httpMethod": "GET",
                "httpPath": "/api/v1/favorites/limit",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          },
          {
            "id": "F19-01:5",
            "label": "GET /api/v1/users/search — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/account/controller/UserController.java",
                "controller": "UserController",
                "method": "searchUsers",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/search",
                "targetLine": 41,
                "methodLine": 42
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": true,
        "count": 2,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 2,
        "files": [
          "community_app/test/presentation/profile/favorite_person_http_test.dart",
          "community_app/test/widget/favorite/favorite_list_screen_test.dart"
        ],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F19-02",
      "domain": "관심인",
      "name": "관심인 캘린더·새 이벤트 알림",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/19_favorite/F19-02_favorite-calendar_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/19_favorite/F19-02_favorite-calendar_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F19-02:1",
            "label": "GET /api/v1/calendar/favorites/monthly — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/FavoriteCalendarController.java",
                "controller": "FavoriteCalendarController",
                "method": "getFavoritesMonthly",
                "httpMethod": "GET",
                "httpPath": "/api/v1/calendar/favorites/monthly",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F19-02:2",
            "label": "GET /api/v1/calendar/favorites/{targetUserId}/monthly — 관심인 흐름",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/FavoriteCalendarController.java",
                "controller": "FavoriteCalendarController",
                "method": "getFavoritePersonMonthly",
                "httpMethod": "GET",
                "httpPath": "/api/v1/calendar/favorites/{targetUserId}/monthly",
                "targetLine": 45,
                "methodLine": 46
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F19-03",
      "domain": "관심인",
      "name": "공개범위(프라이버시) 설정",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/19_favorite/F19-03_privacy-visibility-settings_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/19_favorite/F19-03_privacy-visibility-settings_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 6,
        "verified": 6,
        "retired": 0,
        "entries": [
          {
            "id": "F19-03:1",
            "label": "GET /api/v1/users/me/privacy — 공개 범위·가입 클럽",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/PrivacySettingController.java",
                "controller": "PrivacySettingController",
                "method": "getMyPrivacy",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/me/privacy",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          },
          {
            "id": "F19-03:2",
            "label": "PUT /api/v1/users/me/privacy/calendar — 공개 범위·가입 클럽",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/PrivacySettingController.java",
                "controller": "PrivacySettingController",
                "method": "modifyCalendarPrivacy",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/privacy/calendar",
                "targetLine": 43,
                "methodLine": 44
              }
            ]
          },
          {
            "id": "F19-03:3",
            "label": "PUT /api/v1/users/me/privacy/clubs — 공개 범위·가입 클럽",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/PrivacySettingController.java",
                "controller": "PrivacySettingController",
                "method": "modifyClubPrivacy",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/privacy/clubs",
                "targetLine": 56,
                "methodLine": 57
              }
            ]
          },
          {
            "id": "F19-03:4",
            "label": "PUT /api/v1/users/me/privacy/strangers — 공개 범위·가입 클럽",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/PrivacySettingController.java",
                "controller": "PrivacySettingController",
                "method": "modifyHideFromStrangers",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/privacy/strangers",
                "targetLine": 69,
                "methodLine": 70
              }
            ]
          },
          {
            "id": "F19-03:5",
            "label": "PUT /api/v1/users/me/privacy/search-visibility — 공개 범위·가입 클럽",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/PrivacySettingController.java",
                "controller": "PrivacySettingController",
                "method": "modifyHideFromSearch",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/users/me/privacy/search-visibility",
                "targetLine": 82,
                "methodLine": 83
              }
            ]
          },
          {
            "id": "F19-03:6",
            "label": "GET /api/v1/users/{targetUserId}/clubs — 공개 범위·가입 클럽",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/favorite/controller/UserClubController.java",
                "controller": "UserClubController",
                "method": "getUserClubs",
                "httpMethod": "GET",
                "httpPath": "/api/v1/users/{targetUserId}/clubs",
                "targetLine": 33,
                "methodLine": 34
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F20-01",
      "domain": "고객지원",
      "name": "작성자 문의·호스트 응대·관할 이관",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/20_support/F20-01_inquiry_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/20_support/F20-01_inquiry_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 10,
        "verified": 10,
        "retired": 0,
        "entries": [
          {
            "id": "F20-01:1",
            "label": "POST /api/v1/inquiries",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/InquiryController.java",
                "controller": "InquiryController",
                "method": "addInquiry",
                "httpMethod": "POST",
                "httpPath": "/api/v1/inquiries",
                "targetLine": 37,
                "methodLine": 38
              }
            ]
          },
          {
            "id": "F20-01:2",
            "label": "GET /api/v1/inquiries/me/page",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/InquiryController.java",
                "controller": "InquiryController",
                "method": "getMyInquiryPage",
                "httpMethod": "GET",
                "httpPath": "/api/v1/inquiries/me/page",
                "targetLine": 51,
                "methodLine": 52
              }
            ]
          },
          {
            "id": "F20-01:3",
            "label": "GET /api/v1/inquiries/me/page",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/InquiryController.java",
                "controller": "InquiryController",
                "method": "getMyInquiryPage",
                "httpMethod": "GET",
                "httpPath": "/api/v1/inquiries/me/page",
                "targetLine": 51,
                "methodLine": 52
              }
            ]
          },
          {
            "id": "F20-01:4",
            "label": "GET /api/v1/inquiries/{inquiryId:[0-9]+}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/InquiryController.java",
                "controller": "InquiryController",
                "method": "getInquiry",
                "httpMethod": "GET",
                "httpPath": "/api/v1/inquiries/{inquiryId:[0-9]+}",
                "targetLine": 63,
                "methodLine": 64
              }
            ]
          },
          {
            "id": "F20-01:5",
            "label": "POST /api/v1/inquiries/{inquiryId}/messages",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/InquiryController.java",
                "controller": "InquiryController",
                "method": "addMessage",
                "httpMethod": "POST",
                "httpPath": "/api/v1/inquiries/{inquiryId}/messages",
                "targetLine": 75,
                "methodLine": 76
              }
            ]
          },
          {
            "id": "F20-01:6",
            "label": "GET /api/v1/host/inquiries/{inquiryId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/HostInquiryController.java",
                "controller": "HostInquiryController",
                "method": "getInquiry",
                "httpMethod": "GET",
                "httpPath": "/api/v1/host/inquiries/{inquiryId}",
                "targetLine": 48,
                "methodLine": 49
              }
            ]
          },
          {
            "id": "F20-01:7",
            "label": "POST /api/v1/host/inquiries/{inquiryId}/messages",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/HostInquiryController.java",
                "controller": "HostInquiryController",
                "method": "reply",
                "httpMethod": "POST",
                "httpPath": "/api/v1/host/inquiries/{inquiryId}/messages",
                "targetLine": 60,
                "methodLine": 61
              }
            ]
          },
          {
            "id": "F20-01:8",
            "label": "POST /api/v1/host/inquiries/{inquiryId}/escalate",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/HostInquiryController.java",
                "controller": "HostInquiryController",
                "method": "escalate",
                "httpMethod": "POST",
                "httpPath": "/api/v1/host/inquiries/{inquiryId}/escalate",
                "targetLine": 80,
                "methodLine": 81
              }
            ]
          },
          {
            "id": "F20-01:9",
            "label": "POST /api/v1/host/inquiries/{inquiryId}/transfer-to-club",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/HostInquiryController.java",
                "controller": "HostInquiryController",
                "method": "transferToClub",
                "httpMethod": "POST",
                "httpPath": "/api/v1/host/inquiries/{inquiryId}/transfer-to-club",
                "targetLine": 93,
                "methodLine": 94
              }
            ]
          },
          {
            "id": "F20-01:10",
            "label": "POST /api/v1/host/inquiries/{inquiryId}/close",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/inquiry/controller/HostInquiryController.java",
                "controller": "HostInquiryController",
                "method": "close",
                "httpMethod": "POST",
                "httpPath": "/api/v1/host/inquiries/{inquiryId}/close",
                "targetLine": 106,
                "methodLine": 107
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 1,
      "pendingReview": 0
    },
    {
      "id": "F20-02",
      "domain": "고객지원",
      "name": "원천별 운영 이슈·증빙·처리 대화",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/20_support/F20-02_operational-issue_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/20_support/F20-02_operational-issue_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F20-02:1",
            "label": "POST /api/v1/support/issues",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/support/controller/OperationalIssueController.java",
                "controller": "OperationalIssueController",
                "method": "addIssue",
                "httpMethod": "POST",
                "httpPath": "/api/v1/support/issues",
                "targetLine": 52,
                "methodLine": 53
              }
            ]
          },
          {
            "id": "F20-02:2",
            "label": "GET /api/v1/support/issues/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/support/controller/OperationalIssueController.java",
                "controller": "OperationalIssueController",
                "method": "getMyIssues",
                "httpMethod": "GET",
                "httpPath": "/api/v1/support/issues/me",
                "targetLine": 65,
                "methodLine": 66
              }
            ]
          },
          {
            "id": "F20-02:3",
            "label": "GET /api/v1/support/issues/me/by-source",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/support/controller/OperationalIssueController.java",
                "controller": "OperationalIssueController",
                "method": "getMyIssuesBySource",
                "httpMethod": "GET",
                "httpPath": "/api/v1/support/issues/me/by-source",
                "targetLine": 78,
                "methodLine": 79
              }
            ]
          },
          {
            "id": "F20-02:4",
            "label": "GET /api/v1/support/issues/{issueId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/support/controller/OperationalIssueController.java",
                "controller": "OperationalIssueController",
                "method": "getMyIssue",
                "httpMethod": "GET",
                "httpPath": "/api/v1/support/issues/{issueId}",
                "targetLine": 92,
                "methodLine": 93
              }
            ]
          },
          {
            "id": "F20-02:5",
            "label": "POST /api/v1/support/issues/{issueId}/messages",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/support/controller/OperationalIssueController.java",
                "controller": "OperationalIssueController",
                "method": "addMessage",
                "httpMethod": "POST",
                "httpPath": "/api/v1/support/issues/{issueId}/messages",
                "targetLine": 105,
                "methodLine": 106
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "open",
      "proof": "real",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F20-03",
      "domain": "고객지원",
      "name": "출처별 지원 FAQ·검색·실패 복구",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/20_support/F20-03_support-faq_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/20_support/F20-03_support-faq_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 1,
        "verified": 1,
        "retired": 0,
        "entries": [
          {
            "id": "F20-03:1",
            "label": "GET /api/v1/support/faq/suggestions",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/support/controller/SupportFaqController.java",
                "controller": "SupportFaqController",
                "method": "getSuggestions",
                "httpMethod": "GET",
                "httpPath": "/api/v1/support/faq/suggestions",
                "targetLine": 32,
                "methodLine": 33
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "open",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-01",
      "domain": "제공자 배정·정산",
      "name": "제공자 배정·프로필·상품·계약조건",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-01_provider-assignment_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-01_provider-assignment_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 30,
        "verified": 30,
        "retired": 0,
        "entries": [
          {
            "id": "F21-01:1",
            "label": "POST /api/v1/events/{eventId}/assignments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "add",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments",
                "targetLine": 87,
                "methodLine": 88
              }
            ]
          },
          {
            "id": "F21-01:2",
            "label": "GET /api/v1/events/{eventId}/assignments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "getByEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/assignments",
                "targetLine": 173,
                "methodLine": 174
              }
            ]
          },
          {
            "id": "F21-01:3",
            "label": "GET /api/v1/me/assignments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "myAssignments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/me/assignments",
                "targetLine": 636,
                "methodLine": 639
              }
            ]
          },
          {
            "id": "F21-01:4",
            "label": "POST /api/v1/me/assignments/{assignmentId}/accept",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "accept",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/assignments/{assignmentId}/accept",
                "targetLine": 648,
                "methodLine": 651
              }
            ]
          },
          {
            "id": "F21-01:5",
            "label": "POST /api/v1/me/assignments/{assignmentId}/reject",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "reject",
                "httpMethod": "POST",
                "httpPath": "/api/v1/me/assignments/{assignmentId}/reject",
                "targetLine": 661,
                "methodLine": 664
              }
            ]
          },
          {
            "id": "F21-01:6",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/confirm",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "confirm",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/confirm",
                "targetLine": 216,
                "methodLine": 217
              }
            ]
          },
          {
            "id": "F21-01:7",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/terms",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "proposeTerms",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/terms",
                "targetLine": 229,
                "methodLine": 230
              }
            ]
          },
          {
            "id": "F21-01:8",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/terms/quote",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "submitQuote",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/terms/quote",
                "targetLine": 244,
                "methodLine": 245
              }
            ]
          },
          {
            "id": "F21-01:9",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/terms/accept",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "acceptTerms",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/terms/accept",
                "targetLine": 259,
                "methodLine": 260
              }
            ]
          },
          {
            "id": "F21-01:10",
            "label": "GET /api/v1/events/{eventId}/assignments/{assignmentId}/terms/current",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "currentTerms",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/terms/current",
                "targetLine": 276,
                "methodLine": 277
              }
            ]
          },
          {
            "id": "F21-01:11",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/fulfillment",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "recordFulfillment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/fulfillment",
                "targetLine": 291,
                "methodLine": 292
              }
            ]
          },
          {
            "id": "F21-01:12",
            "label": "POST /api/v1/events/{eventId}/assignments/from-catalog",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/CatalogAssignmentController.java",
                "controller": "CatalogAssignmentController",
                "method": "addFromCatalog",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/from-catalog",
                "targetLine": 41,
                "methodLine": 42
              }
            ]
          },
          {
            "id": "F21-01:13",
            "label": "POST /api/v1/providers/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "register",
                "httpMethod": "POST",
                "httpPath": "/api/v1/providers/me",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F21-01:14",
            "label": "GET /api/v1/providers/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "getMyProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/me",
                "targetLine": 71,
                "methodLine": 72
              }
            ]
          },
          {
            "id": "F21-01:15",
            "label": "PUT /api/v1/providers/me",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "modify",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/providers/me",
                "targetLine": 83,
                "methodLine": 84
              }
            ]
          },
          {
            "id": "F21-01:16",
            "label": "POST /api/v1/providers/me/visibility",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "setVisibility",
                "httpMethod": "POST",
                "httpPath": "/api/v1/providers/me/visibility",
                "targetLine": 95,
                "methodLine": 96
              }
            ]
          },
          {
            "id": "F21-01:17",
            "label": "POST /api/v1/providers/me/documents",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "submitDocuments",
                "httpMethod": "POST",
                "httpPath": "/api/v1/providers/me/documents",
                "targetLine": 111,
                "methodLine": 112
              }
            ]
          },
          {
            "id": "F21-01:18",
            "label": "GET /api/v1/providers/me/documents",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "getMyDocuments",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/me/documents",
                "targetLine": 138,
                "methodLine": 139
              }
            ]
          },
          {
            "id": "F21-01:19",
            "label": "GET /api/v1/providers/me/verification-history",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "getVerificationHistory",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/me/verification-history",
                "targetLine": 153,
                "methodLine": 154
              }
            ]
          },
          {
            "id": "F21-01:20",
            "label": "GET /api/v1/providers/{userId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/ProviderProfileController.java",
                "controller": "ProviderProfileController",
                "method": "getPublicProfile",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/{userId}",
                "targetLine": 164,
                "methodLine": 165
              }
            ]
          },
          {
            "id": "F21-01:21",
            "label": "POST /api/v1/providers/me/offerings",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "addOffering",
                "httpMethod": "POST",
                "httpPath": "/api/v1/providers/me/offerings",
                "targetLine": 41,
                "methodLine": 42
              }
            ]
          },
          {
            "id": "F21-01:22",
            "label": "GET /api/v1/providers/me/offerings",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "getMyOfferings",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/me/offerings",
                "targetLine": 54,
                "methodLine": 55
              }
            ]
          },
          {
            "id": "F21-01:23",
            "label": "GET /api/v1/providers/me/offerings/{offeringId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "getMyOffering",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/me/offerings/{offeringId}",
                "targetLine": 66,
                "methodLine": 67
              }
            ]
          },
          {
            "id": "F21-01:24",
            "label": "PUT /api/v1/providers/me/offerings/{offeringId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "modifyOffering",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/providers/me/offerings/{offeringId}",
                "targetLine": 78,
                "methodLine": 79
              }
            ]
          },
          {
            "id": "F21-01:25",
            "label": "POST /api/v1/providers/me/offerings/{offeringId}/status",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "changeStatus",
                "httpMethod": "POST",
                "httpPath": "/api/v1/providers/me/offerings/{offeringId}/status",
                "targetLine": 91,
                "methodLine": 92
              }
            ]
          },
          {
            "id": "F21-01:26",
            "label": "POST /api/v1/providers/me/offerings/{offeringId}/photos",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "addPhoto",
                "httpMethod": "POST",
                "httpPath": "/api/v1/providers/me/offerings/{offeringId}/photos",
                "targetLine": 104,
                "methodLine": 105
              }
            ]
          },
          {
            "id": "F21-01:27",
            "label": "DELETE /api/v1/providers/me/offerings/{offeringId}/photos/{photoId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "deletePhoto",
                "httpMethod": "DELETE",
                "httpPath": "/api/v1/providers/me/offerings/{offeringId}/photos/{photoId}",
                "targetLine": 117,
                "methodLine": 118
              }
            ]
          },
          {
            "id": "F21-01:28",
            "label": "PUT /api/v1/providers/me/offerings/{offeringId}/photos/order",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingController.java",
                "controller": "OfferingController",
                "method": "reorderPhotos",
                "httpMethod": "PUT",
                "httpPath": "/api/v1/providers/me/offerings/{offeringId}/photos/order",
                "targetLine": 130,
                "methodLine": 131
              }
            ]
          },
          {
            "id": "F21-01:29",
            "label": "GET /api/v1/providers/offerings",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingCatalogController.java",
                "controller": "OfferingCatalogController",
                "method": "search",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/offerings",
                "targetLine": 39,
                "methodLine": 40
              }
            ]
          },
          {
            "id": "F21-01:30",
            "label": "GET /api/v1/providers/offerings/{offeringId}",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/provider/controller/OfferingCatalogController.java",
                "controller": "OfferingCatalogController",
                "method": "getOffering",
                "httpMethod": "GET",
                "httpPath": "/api/v1/providers/offerings/{offeringId}",
                "targetLine": 51,
                "methodLine": 52
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 2,
      "launchScope": "sealed",
      "proof": "local",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-02",
      "domain": "제공자 배정·정산",
      "name": "참가자 서비스 이용료 첫 납부·추가 납부·자동 분담",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-02_participant-fee-charge_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-02_participant-fee-charge_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F21-02:1",
            "label": "GET /api/v1/events/{eventId}/assignments/my-charge-status",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "myChargeStatus",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/assignments/my-charge-status",
                "targetLine": 187,
                "methodLine": 188
              }
            ]
          },
          {
            "id": "F21-02:2",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/charge",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "charge",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/charge",
                "targetLine": 323,
                "methodLine": 324
              }
            ]
          },
          {
            "id": "F21-02:3",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/charge/topup",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "topup",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/charge/topup",
                "targetLine": 346,
                "methodLine": 347
              }
            ]
          },
          {
            "id": "F21-02:4",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/charge/my-share",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "chargeMyShare",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/charge/my-share",
                "targetLine": 371,
                "methodLine": 372
              }
            ]
          },
          {
            "id": "F21-02:5",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/service-fee",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "setServiceFee",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/service-fee",
                "targetLine": 306,
                "methodLine": 307
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-03",
      "domain": "제공자 배정·정산",
      "name": "제공자 정산 확정·주간 지급·지급 재처리",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-03_provider-settlement_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-03_provider-settlement_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F21-03:1",
            "label": "GET /api/v1/events/{eventId}/assignments/{assignmentId}/settlement-readiness",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "settlementReadiness",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/settlement-readiness",
                "targetLine": 574,
                "methodLine": 577
              }
            ]
          },
          {
            "id": "F21-03:2",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/settle",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "settle",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/settle",
                "targetLine": 589,
                "methodLine": 592
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-04",
      "domain": "제공자 배정·정산",
      "name": "무료 제외·되돌리기·호스트 대납",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-04_free-invite-host-subsidy_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-04_free-invite-host-subsidy_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 4,
        "verified": 4,
        "retired": 0,
        "entries": [
          {
            "id": "F21-04:1",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/free-exclude",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "freeExclude",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/free-exclude",
                "targetLine": 392,
                "methodLine": 393
              }
            ]
          },
          {
            "id": "F21-04:2",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/free-exclude/cancel",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "cancelFreeExclude",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/free-exclude/cancel",
                "targetLine": 408,
                "methodLine": 409
              }
            ]
          },
          {
            "id": "F21-04:3",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/subsidize",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "subsidize",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/subsidize",
                "targetLine": 434,
                "methodLine": 435
              }
            ]
          },
          {
            "id": "F21-04:4",
            "label": "GET /api/v1/events/{eventId}/assignments/{assignmentId}/coverages",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "getCoverages",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/coverages",
                "targetLine": 201,
                "methodLine": 202
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-05",
      "domain": "제공자 배정·정산",
      "name": "제공자 이용료 환불·정산 후 회수·배정 종료",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-05_refund-clawback_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-05_refund-clawback_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 5,
        "verified": 5,
        "retired": 0,
        "entries": [
          {
            "id": "F21-05:1",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/refund",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "refund",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/refund",
                "targetLine": 458,
                "methodLine": 461
              }
            ]
          },
          {
            "id": "F21-05:2",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/partial-refund",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "partialRefund",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/partial-refund",
                "targetLine": 512,
                "methodLine": 515
              }
            ]
          },
          {
            "id": "F21-05:3",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/clawback",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "clawback",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/clawback",
                "targetLine": 536,
                "methodLine": 539
              }
            ]
          },
          {
            "id": "F21-05:4",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/noshow-forfeit",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "noShowForfeit",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/noshow-forfeit",
                "targetLine": 483,
                "methodLine": 486
              }
            ]
          },
          {
            "id": "F21-05:5",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/cancel",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "cancel",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/cancel",
                "targetLine": 612,
                "methodLine": 615
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-06",
      "domain": "제공자 배정·정산",
      "name": "수락 조건의 계약금 선납·적용·취소",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-06_engagement-prepayment_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-06_engagement-prepayment_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 3,
        "verified": 3,
        "retired": 0,
        "entries": [
          {
            "id": "F21-06:1",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/prepayment/wallet",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "payPrepaymentByWallet",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/prepayment/wallet",
                "targetLine": 135,
                "methodLine": 136
              }
            ]
          },
          {
            "id": "F21-06:2",
            "label": "POST /api/v1/events/{eventId}/assignments/{assignmentId}/prepayment/{prepaymentId}/cancel",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "cancelPrepayment",
                "httpMethod": "POST",
                "httpPath": "/api/v1/events/{eventId}/assignments/{assignmentId}/prepayment/{prepaymentId}/cancel",
                "targetLine": 156,
                "methodLine": 157
              }
            ]
          },
          {
            "id": "F21-06:3",
            "label": "GET /api/v1/events/{eventId}/assignments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "getByEvent",
                "httpMethod": "GET",
                "httpPath": "/api/v1/events/{eventId}/assignments",
                "targetLine": 173,
                "methodLine": 174
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    },
    {
      "id": "F21-07",
      "domain": "제공자 배정·정산",
      "name": "정기모임 묶음 배정·정산",
      "scenarioCount": 0,
      "scenarioSource": "상세 시나리오 문서 없음",
      "scenarioPath": "business_logic/prd/02_feature_prds/21_curated/F21-07_regular-meeting-bulk_prd.md",
      "publishedDocumentPath": "business_logic/prd/02_feature_prds/21_curated/F21-07_regular-meeting-bulk_prd.md",
      "scenarioDefinition": {
        "formal": false,
        "documentScenarioCount": null
      },
      "trace": {
        "backendPath": null,
        "total": 2,
        "verified": 2,
        "retired": 0,
        "entries": [
          {
            "id": "F21-07:1",
            "label": "POST /api/v1/regular-meetings/{meetingId}/assignments",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "bulkAssignToRegularMeeting",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{meetingId}/assignments",
                "targetLine": 101,
                "methodLine": 102
              }
            ]
          },
          {
            "id": "F21-07:2",
            "label": "POST /api/v1/regular-meetings/{meetingId}/settlements",
            "status": "verified",
            "note": "",
            "endpoints": [
              {
                "targetPath": "community_api/api-app/src/main/java/com/endside/community/curated/controller/ServiceAssignmentController.java",
                "controller": "ServiceAssignmentController",
                "method": "bulkSettleRegularMeeting",
                "httpMethod": "POST",
                "httpPath": "/api/v1/regular-meetings/{meetingId}/settlements",
                "targetLine": 117,
                "methodLine": 118
              }
            ]
          }
        ]
      },
      "automated": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "journey": {
        "directlyLinked": false,
        "count": 0,
        "featureMarkerCount": 0,
        "scenarioReferenceCount": 0,
        "files": [],
        "markerCandidateFiles": []
      },
      "evidenceStage": 1,
      "launchScope": "sealed",
      "proof": "auto",
      "knownIssues": 0,
      "pendingReview": 0
    }
  ]
};
