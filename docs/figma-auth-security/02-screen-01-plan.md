# 화면 1 계획서

대상 노드:

- `1:671`

원본:

- `https://www.figma.com/design/tzuiJ7MthzAkrO9zOoVW8F/Trust-Scope---Auth---Security?node-id=1-671&m=dev`

## 목표

첫 번째 화면을 구현하고, 사용자에게 검수를 요청한다.

## 현재 상태

스크린샷 기준으로 1차 구현을 진행할 수 있는 상태다.

Figma MCP 접근은 계속 막혀 있으므로, 현재는 아래 스크린샷을 기준으로 작업한다.

- `Security Scanner` 대시보드 캡처

## 구현 결정

### 라우트 위치

- `src/routes/index.tsx`
- 보조 경로: `src/routes/trust-scope.security-scanner.tsx`
- 경로: `/`

선정 이유:

- 앞으로 남은 제품 화면도 같은 `trust-scope/*` 네임스페이스로 확장 가능
- 기존 마케팅 홈/데모 라우트와 시각 구조가 완전히 달라 분리 가치가 큼
- 글로벌 `Header/Footer`를 숨기고 제품 셸을 자체 렌더링하기 쉬움

### 컴포넌트/데이터 구조

- 전용 데이터 모듈:
  - `src/lib/trust-scope/security-scanner/types.ts`
  - `src/lib/trust-scope/security-scanner/fixtures.ts`
  - `src/lib/trust-scope/security-scanner/mappers.ts`
  - `src/lib/trust-scope/security-scanner/index.ts`
- 1차 구현은 단일 화면 라우트 안에서 조합
- 추후 재사용 후보:
  - `TrustScopeNavLink`
  - `MetricCard`
  - `FindingCard`
  - `AuditLogCard`

### 화면 유형

- 분석형 보안 대시보드
- 좌측 내비게이션 + 상단 툴바 + 본문 2열

### 정보 구조

- 1순위: 현재 스캔 타깃과 위험 요약
- 2순위: 탭 기반 상세 결과
- 3순위: AI 감사 로그와 PDF 액션
- 보조 정보: 하단 규정/문서 링크

### 데이터 구조

- `brand`: 제품명, 태그라인
- `navItems`: 좌측 메뉴 정보
- `address`: 상단 주소/타깃 입력값
- `target`: 스캔 대상 host, ip
- `metrics`: 위험/통과 수치 카드
- `tabs`: 결과 영역 탭 정의
- `findings`: 현재 탭의 상세 취약점 카드
- `rawHeaders`: 원문 응답 헤더 줄 단위 배열
- `auditEntries`: AI 감사 로그 카드 목록

### 레이아웃 메모

- 데스크톱 기준 `sidebar / content` 2단
- 본문은 `main results / audit rail` 2단
- 모바일에서는 사이드바와 감사 로그가 위아래로 접히는 구조로 대응

## 구현 전에 확인할 항목

스크린샷 기반으로 1차 결정 완료. Figma 접근이 열리면 아래 항목을 재보정한다.

### 1. 시각 보정

- 카드 높이와 내부 여백
- 폰트 두께와 자간
- 우측 감사 로그 패널 폭
- 탭 언더라인 길이와 글로우 강도

### 2. 인터랙션 보정

- 탭 전환 애니메이션 필요 여부
- 좌측 메뉴 active 상태 표현
- PDF 버튼 hover/focus 스타일

### 3. 데이터 연결 시 보강

- 스캔 결과를 어떤 서버 응답 형태로 받는지
- 감사 로그를 스트리밍할지 일괄 로드할지
- 탭별 결과 스키마를 통합할지 분리할지

## 구현 결정 로그

- 2026-06-22: Figma MCP 접근 실패 지속
- 2026-06-22: 사용자 제공 스크린샷 기반으로 화면 1 구현 방향 확정
- 2026-06-22: 루트 `/`를 TrustScope 서비스 엔트리로 사용

## 사용자 검수 포인트

첫 화면 구현 후 아래를 확인받는다.

- 스크린샷과 충분히 비슷한가
- 좌측 내비게이션과 우측 감사 로그 폭이 맞는가
- 코드/모노톤 분위기가 제품 의도와 맞는가
- 다음 화면도 같은 `trust-scope/*` 구조로 진행해도 되는가

## 현재 필요한 입력

다음 중 하나가 필요하다.

1. 현재 구현안 검수
2. 오탈자/텍스트 문구 보정
3. 다음 화면 스크린샷 또는 접근 가능한 설계 자료 전달
