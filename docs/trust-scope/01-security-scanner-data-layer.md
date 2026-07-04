# TrustScope Security Scanner 데이터 레이어 정리

## 목적

`Security Scanner` 화면 데이터가 한 파일에 모두 들어 있으면 다음 문제가 생깁니다.

- 타입 정의와 샘플 데이터가 섞여 읽기 어렵다
- 실제 API 연결 지점이 불명확하다
- 컴포넌트가 fixture와 직접 결합되기 쉽다

그래서 이번 작업에서 데이터 레이어를 아래 4개 파일로 분리했습니다.

## 최종 구조

```txt
src/lib/trust-scope/security-scanner/
  types.ts
  fixtures.ts
  mappers.ts
  index.ts
```

## 파일별 역할

### `types.ts`

도메인 타입과 미래 API 응답 타입을 둡니다.

포함 내용:

- `TrustScopeNavItem`
- `ScannerMetric`
- `ScannerFinding`
- `AuditLogEntry`
- `SecurityScannerScreenData`
- `SecurityScannerApiResponse`

원칙:

- UI가 최종적으로 소비하는 shape를 먼저 정의
- API 응답 타입은 optional 중심으로 둬서 점진 연결을 허용

### `fixtures.ts`

현재 디자인 검수용 기본 데이터를 둡니다.

포함 내용:

- `securityScannerFixture`

원칙:

- route나 JSX 파일에 긴 mock 데이터를 두지 않음
- 화면이 즉시 렌더 가능한 기본 상태 유지

### `mappers.ts`

미래 API 응답을 UI 도메인 타입으로 바꾸는 순수 함수를 둡니다.

포함 내용:

- `mapSecurityScannerApiResponse(...)`

원칙:

- 서버 응답 shape와 UI shape를 직접 섞지 않음
- 누락 필드는 fixture/base 값으로 보정
- 매핑 로직은 route/component가 아니라 `lib` 계층에 둠

### `index.ts`

feature 외부에서 사용하는 공개 진입점입니다.

원칙:

- 일반적인 import는 `#/lib/trust-scope/security-scanner`로 통일
- 내부 파일 구조가 바뀌어도 소비 코드는 안정적으로 유지

## 왜 이 구조가 좋은가

### 1. 컴포넌트가 단순해진다

화면 컴포넌트는 렌더링과 조합에 집중하고, 데이터 정의/가공은 `lib`가 담당합니다.

### 2. API 연결 준비가 된다

나중에는 아래 흐름으로 자연스럽게 확장할 수 있습니다.

1. 서버 응답 수신
2. `mapSecurityScannerApiResponse`
3. `SecurityScannerScreenData`로 변환
4. 화면 렌더링

### 3. 테스트 포인트가 분리된다

- 타입 검증: `types.ts`
- 샘플 데이터 검수: `fixtures.ts`
- 변환 규칙 검증: `mappers.ts`

## 현재 코드 적용 원칙

- feature UI:
  - `src/components/trust-scope/security-scanner/*`
- feature 데이터:
  - `src/lib/trust-scope/security-scanner/*`
- route는 데이터 상세 구현을 몰라도 되게 유지

## 이후 확장 가이드

### API 타입 세분화

- 응답이 커지면 `summary`, `findings`, `audit` 단위로 타입 분리

### mapper 세분화

- 탭별 응답 구조가 달라지면 mapper를 기능별로 분리
- 예:
  - `mapCorsScanResponse`
  - `mapHeaderAuditResponse`
  - `mapTlsAuditResponse`

### fixture 확장

- 정상 상태
- 빈 상태
- 에러 상태
- 로딩/스트리밍 상태

를 별도 fixture로 추가 가능

## 이번 작업의 의미

이번 분리는 단순 파일 정리가 아니라 `feature-based + route-based + shared` 구조를 데이터 계층까지 확장한 작업입니다.

즉 지금부터는:

- `routes`: 진입점
- `components`: 화면 UI
- `lib/types-fixtures-mappers`: 데이터 구조와 변환 규칙

으로 역할이 더 명확하게 나뉜 상태입니다.
