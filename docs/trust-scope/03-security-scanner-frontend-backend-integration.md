# TrustScope Security Scanner 프론트-백엔드 연동 메모

기준일:
- `2026-07-12`

## 목적

배포 완료된 Railway 백엔드 `trust-scope-backend-production.up.railway.app`를 현재 TrustScope 프론트와 안전하게 연동하기 위한 구조를 정리합니다.

이번 연동의 핵심은:

- 브라우저에서 Railway 백엔드를 직접 치지 않기
- `SCANNER_API_TOKEN`을 프론트 클라이언트에 노출하지 않기
- 현재 Security Scanner UI를 실제 스캔 요청 흐름과 연결하기

## 연결 대상 백엔드

참고 레포:

- `/Users/coder/Desktop/project/trust-scope-backend`

확인한 백엔드 구조:

- public health endpoint:
  - `GET /health`
- protected scan endpoint:
  - `POST /api/v1/scans`
- 인증 방식:
  - `Authorization: Bearer <SCANNER_API_TOKEN>`

백엔드 request body:

```json
{
  "url": "https://example.com"
}
```

백엔드 response shape:

- `address`
- `target`
- `tabs`
- `activeTab`
- `metrics`
- `findings`
- `rawHeaders`
- `auditEntries`

이 응답 shape는 현재 프론트의 `mapSecurityScannerApiResponse(...)`와 거의 직접 연결 가능합니다.

## 이번 프론트 연동 방식

## 선택한 방식

- **브라우저 -> 프론트 앱 내부 API 프록시 -> Railway 백엔드**

즉 브라우저는 같은 origin의 TrustScope 앱만 호출하고, 서버 측 프록시가 실제 Railway 백엔드를 호출합니다.

## 왜 이 방식이 좋은가

- 토큰이 브라우저로 노출되지 않음
- 브라우저 CORS 설정에 덜 의존적임
- 프론트 UI는 안정적인 same-origin API만 사용하면 됨
- 나중에 백엔드 URL이 바뀌어도 프론트 UI 수정 범위가 작음

## 추가된 프론트 API

### 1. Health proxy

파일:

- [src/routes/api/trust-scope/health.ts](/Users/coder/Desktop/project/trust-scope/src/routes/api/trust-scope/health.ts)

역할:

- 프론트 서버가 Railway 백엔드의 `/health`를 호출
- 브라우저는 `/api/trust-scope/health`만 호출

### 2. Scan proxy

파일:

- [src/routes/api/trust-scope/scans.ts](/Users/coder/Desktop/project/trust-scope/src/routes/api/trust-scope/scans.ts)

역할:

- 프론트 서버가 Railway 백엔드의 `POST /api/v1/scans`를 호출
- Bearer token은 서버 환경변수에서만 읽음
- 브라우저는 `/api/trust-scope/scans`만 호출

## 서버 전용 helper

파일:

- [src/lib/trust-scope/security-scanner/backend.ts](/Users/coder/Desktop/project/trust-scope/src/lib/trust-scope/security-scanner/backend.ts)

역할:

- Railway base URL 관리
- scan endpoint 호출
- health endpoint 호출
- token 누락 시 명시적 오류 반환

주의:

- 이 파일은 서버 전용 helper로 취급
- 클라이언트에서 직접 import하지 않음

## UI 변경점

파일:

- [src/components/trust-scope/security-scanner/SecurityScannerScreen.tsx](/Users/coder/Desktop/project/trust-scope/src/components/trust-scope/security-scanner/SecurityScannerScreen.tsx)
- [src/components/trust-scope/security-scanner/ScannerTopbar.tsx](/Users/coder/Desktop/project/trust-scope/src/components/trust-scope/security-scanner/ScannerTopbar.tsx)
- [src/components/trust-scope/security-scanner/TrustScopeSidebar.tsx](/Users/coder/Desktop/project/trust-scope/src/components/trust-scope/security-scanner/TrustScopeSidebar.tsx)

변경 내용:

- 상단 주소 영역을 실제 입력 가능한 scan form으로 전환
- `Run Scan` 버튼 추가
- 사이드바 `Start New Scan` 버튼이 실제 scan action을 호출
- backend health 상태 표시
- scan 실패 시 오류 메시지 표시
- 성공 시 fixture 대신 live backend 결과 렌더링

## 환경변수 규칙

프론트 앱 서버 환경에 아래 값을 넣는 것을 권장합니다.

```env
TRUST_SCOPE_BACKEND_URL=https://trust-scope-backend-production.up.railway.app
TRUST_SCOPE_BACKEND_API_TOKEN=replace-with-the-real-scanner-token
```

설명:

- `TRUST_SCOPE_BACKEND_URL`
  - 기본값이 이미 Railway production URL로 들어가 있음
  - 다른 환경을 쓰면 override 가능
- `TRUST_SCOPE_BACKEND_API_TOKEN`
  - 필수
  - 브라우저 환경변수로 노출하면 안 됨
  - `VITE_` prefix를 붙이지 않음

## 현재 동작 방식

1. 화면 로드
2. 프론트가 `/api/trust-scope/health` 호출
3. backend online/offline 상태 표시
4. 사용자가 URL 입력
5. `Run Scan` 또는 `Start New Scan` 실행
6. 프론트가 `/api/trust-scope/scans` 호출
7. 프론트 서버가 Railway 백엔드에 Bearer token 포함 요청
8. 응답을 받아 UI용 shape로 매핑
9. 결과 카드, metrics, audit log를 실데이터로 렌더링

## 남은 작업

- PDF report 버튼의 실제 동작 연결
- tab별 실제 데이터 분리 로직 고도화
- loading / empty / validation error 상태의 더 세밀한 UX
- scan history 저장
- backend auth/token rotation 운영 문서화

## 운영상 주의

- production 프론트 서버에 `TRUST_SCOPE_BACKEND_API_TOKEN`이 반드시 들어 있어야 함
- 브라우저에서 Railway endpoint를 직접 호출하도록 바꾸지 않기
- token은 local `.env.local` 또는 배포 환경 secret으로만 관리
- backend validation이 막는 대상 URL 정책을 우회하지 않기

