# TanStack Start / Router 학습 노트

이 폴더는 `trust-scope` 프로젝트를 보면서 TanStack Start와 TanStack Router를 처음 익히는 사람을 위한 입문 문서입니다.

2026-06-21 기준으로 공식 문서를 참고해서 정리했습니다.

## 추천 읽기 순서

1. `01-tanstack-start-basics.md`
2. `02-tanstack-router-basics.md`
3. `03-project-map.md`

## 이 폴더에서 얻어가면 좋은 것

- TanStack Start가 무엇인지
- TanStack Router가 왜 중요한지
- 파일 기반 라우팅이 프로젝트에서 어떻게 동작하는지
- `loader`, `Link`, 동적 라우트, `createServerFn` 같은 핵심 개념
- 지금 이 저장소에서 어디를 열어보면 되는지

## 빠른 요약

- TanStack Router는 라우팅의 핵심 엔진입니다.
- TanStack Start는 그 Router 위에 SSR, 서버 함수, 앱 셸 구성 같은 풀스택 기능을 얹은 프레임워크입니다.
- 이 프로젝트에서는 `src/routes` 폴더가 화면과 API 라우트를 같이 표현합니다.
- `src/router.tsx`가 라우터를 만들고, `src/routes/__root.tsx`가 공통 문서 셸 역할을 합니다.

## 공식 문서

- TanStack Start Overview:
  `https://tanstack.com/start/latest/docs/framework/react/overview`
- TanStack Start Getting Started:
  `https://tanstack.com/start/latest/docs/framework/react/getting-started`
- TanStack Router Overview:
  `https://tanstack.com/router/latest/docs/framework/react/overview`
- TanStack Router Routing Concepts:
  `https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts`
- TanStack Router Quick Start:
  `https://tanstack.com/router/latest/docs/framework/react/quick-start`
