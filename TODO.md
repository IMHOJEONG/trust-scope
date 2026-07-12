# TrustScope TODO

이 문서는 현재 `trust-scope` 프로젝트의 작업 상태와 다음 할 일을 정리한 실행용 체크리스트입니다.

기준일:
- `2026-07-04`

작업 원칙:
- Auth / Security 화면은 한 번에 하나씩 구현
- 각 화면마다 문서화 -> 구현 -> 검수 -> 다음 화면 순서 유지
- 구조는 `feature-based + route-based + shared` 기준 유지

## 현재 완료

- [x] 루트 `/`를 TrustScope 서비스 진입점으로 정리
- [x] `/example/*` 아래로 예제 프로젝트 분리
- [x] TrustScope 디자인 토큰 방향 정리
- [x] `AGENTS.md` 작성 및 아키텍처 원칙 정리
- [x] Screen 1 `Security Scanner` 1차 구현
- [x] Security Scanner 화면을 feature 컴포넌트 단위로 분리
- [x] Security Scanner 데이터 레이어를 `types / fixtures / mappers / index`로 분리
- [x] Railway 배포된 scanner backend용 프론트 프록시 API 추가
- [x] Security Scanner 입력창과 실제 scan action 연결
- [x] 관련 한국어 문서 작성:
  - `docs/trust-scope/01-security-scanner-data-layer.md`
  - `docs/figma-auth-security/01-implementation-strategy.md`
  - `docs/figma-auth-security/02-screen-01-plan.md`
  - `docs/trust-scope/02-security-scanner-backend-architecture.md`
  - `docs/trust-scope/03-security-scanner-frontend-backend-integration.md`

## 지금 바로 해야 할 일

- [ ] Screen 1 사용자 검수 반영
- [ ] Screen 1 기준으로 수정 포인트 확정:
  - spacing
  - rail width
  - tab emphasis
  - typography density
- [ ] Screen 1의 재사용 가능한 UI를 shared/product primitive로 승격할지 판단

## Auth / Security 화면 구현

### Screen 1. Security Scanner

- [ ] 실제 검수 피드백 반영
- [ ] empty / loading / error 상태 설계
- [ ] 실제 API 응답을 가정한 mapper 확장
- [ ] 상호작용 범위 확정:
  - 탭 전환
  - 네비게이션 active 처리
- [ ] PDF 버튼 동작

### Screen 2

- [ ] 대상 화면 정보 구조 분석
- [ ] 화면 전용 계획 문서 작성
- [ ] 라우트 위치 확정
- [ ] 필요한 공통 컴포넌트 식별
- [ ] 1차 구현
- [ ] 사용자 검수 요청

### Screen 3

- [ ] 대상 화면 정보 구조 분석
- [ ] 화면 전용 계획 문서 작성
- [ ] Screen 2까지의 공통 패턴 재사용 구조 점검
- [ ] 1차 구현
- [ ] 사용자 검수 요청

### Screen 4

- [ ] 대상 화면 정보 구조 분석
- [ ] 화면 전용 계획 문서 작성
- [ ] 최종 공통화 범위 정리
- [ ] 1차 구현
- [ ] 사용자 검수 요청

## 컴포넌트 / 아키텍처

- [ ] TrustScope 전용 product shell 도입 여부 판단
- [ ] 반복되는 카드 패턴을 공통화할지 검토
- [ ] 반복되는 상태 배지 패턴을 공통화할지 검토
- [ ] 반복되는 mono-label / section-heading 패턴을 공통화할지 검토
- [ ] `src/components/trust-scope/*`와 `src/components/ui/*` 경계 재점검
- [ ] feature 내부 config와 lib 데이터 모듈 책임 범위 더 명확히 정리

## 데이터 / API 준비

- [x] Security Scanner API 계약 초안 정의
- [ ] Security Scanner 백엔드 시작 방식 확정:
  - 앱 내부 TypeScript MVP
  - 별도 Rust scanner service
  - 외부 도구 adapter 포함 여부
- [ ] 화면별 fixture를 상태별로 세분화:
  - normal
  - empty
  - loading
  - error
- [ ] mapper 테스트 가능한 단위로 더 분리할지 검토
- [ ] 각 화면의 domain type 초안 작성
- [ ] future API mapper 네이밍 규칙 정리
- [ ] CORS / Security Headers / TLS 규칙 목록 초안 작성

## 품질 / 검증

- [ ] Screen 1 모바일 레이아웃 점검
- [ ] 태블릿 구간 레이아웃 점검
- [ ] 키보드 포커스와 접근성 상태 점검
- [ ] 주요 화면에 대한 기본 렌더 테스트 추가
- [ ] mapper 단위 테스트 추가
- [ ] 빌드 경고 중 큰 청크 원인 파악
- [ ] 필요한 경우 route-level code splitting 검토

## 문서화

- [x] Security Scanner 백엔드 아키텍처 초안 작성
- [x] Security Scanner 프론트-백엔드 연동 문서 작성
- [ ] Screen 2 계획 문서 추가
- [ ] Screen 3 계획 문서 추가
- [ ] Screen 4 계획 문서 추가
- [ ] 공통 컴포넌트 규칙을 별도 문서로 분리할지 검토
- [ ] API 연결 시작 시 데이터 흐름 문서 추가
- [ ] 검수 완료 화면별 변경 이력 기록 방식 정리

## 나중에 해도 되는 일

- [ ] TrustScope 전용 아이콘/일러스트 정리
- [ ] 실제 백엔드 연결 후 mock fixture 축소
- [ ] PDF export 흐름 구체화
- [ ] 보안 이벤트 로그 스트리밍 UX 검토
- [ ] 디자인 시스템 토큰의 semantic alias 확장

## 작업 순서 추천

1. Screen 1 검수 반영
2. Screen 2 분석 문서 작성
3. Screen 2 구현 및 검수
4. Screen 3 진행
5. Screen 4 진행
6. 공통 컴포넌트/데이터/API 정리
7. 테스트와 성능 점검 보강
