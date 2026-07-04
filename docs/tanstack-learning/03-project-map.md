# 03. 이 프로젝트에서 TanStack Start / Router 읽는 법

이 문서는 이 저장소를 기준으로 "어디부터 보면 좋을지"를 정리한 지도입니다.

## 가장 먼저 볼 파일 5개

### 1. `src/router.tsx`

역할:

- 전체 라우터 생성
- `routeTree.gen.ts` 연결
- 기본 프리로드 설정
- Query 연동

여기서 볼 것:

- `createTanStackRouter`
- `routeTree`
- `defaultPreload: "intent"`

해석:

- 사용자가 링크에 마우스를 올리거나 이동 의도가 보이면 미리 준비할 수 있게 설정한 것입니다.

### 2. `src/routes/__root.tsx`

역할:

- 앱 전체 HTML 셸
- 전역 CSS 주입
- 공통 헤더/푸터
- Devtools 연결

여기서 볼 것:

- `createRootRouteWithContext`
- `shellComponent`
- `HeadContent`
- `Scripts`

특히 중요한 점:

- 이 파일은 개별 페이지가 아니라, 모든 페이지를 감싸는 최상단 레이아웃입니다.

### 3. `src/routes/index.tsx`

역할:

- 홈 페이지

여기서 볼 것:

- `createFileRoute("/")`
- `Link`
- 목록 데이터를 화면에 렌더링하는 방식

초보자에게 좋은 이유:

- 복잡한 서버 로직 없이 기본 라우트 구조를 이해하기 좋습니다.

### 4. `src/routes/talks.$slug.tsx`

역할:

- 동적 상세 페이지

여기서 볼 것:

- `params.slug`
- `loader`
- 상세 페이지에서 다른 상세 페이지로 이동하는 `Link`

이 파일을 이해하면:

- "동적 URL + 데이터 조회 + 화면 표시" 흐름이 잡힙니다.

### 5. `src/routes/demo/prisma.tsx`

역할:

- Server Function 예제

여기서 볼 것:

- `createServerFn`
- `loader`
- 서버에서 DB 읽기 / 쓰기

이 파일이 중요한 이유:

- TanStack Start가 단순 라우터가 아니라, 서버 로직과도 자연스럽게 이어진다는 걸 보여줍니다.

## 실제 연결 구조

### 화면 라우트

- `src/routes/index.tsx`
- `src/routes/about.tsx`
- `src/routes/speakers.index.tsx`
- `src/routes/speakers.$slug.tsx`
- `src/routes/talks.index.tsx`
- `src/routes/talks.$slug.tsx`
- `src/routes/schedule.index.tsx`

### API 라우트

- `src/routes/api.remy-chat.ts`
- `src/routes/api/auth/$.ts`
- `src/routes/demo/db-chat-api.ts`

### 서버 함수 예제

- `src/routes/demo/prisma.tsx`

## 추천 학습 순서

### 1단계. 라우트 파일 이름 읽기

먼저 `src/routes` 안 파일 이름만 훑어보세요.

목표:

- "파일 이름이 URL이 되는구나"
- "`$slug`는 동적 파라미터구나"

### 2단계. 홈 페이지 읽기

`src/routes/index.tsx`

목표:

- `createFileRoute`
- `Link`
- 일반 컴포넌트 렌더링

### 3단계. 루트 셸 읽기

`src/routes/__root.tsx`

목표:

- 모든 페이지 공통 구조 이해

### 4단계. 동적 라우트 읽기

`src/routes/talks.$slug.tsx`

목표:

- `params`
- `loader`
- 상세 페이지 데이터 조회

### 5단계. 서버 함수 읽기

`src/routes/demo/prisma.tsx`

목표:

- 브라우저 코드와 서버 코드가 어떻게 연결되는지 이해

## 이 프로젝트에서 기억하면 좋은 포인트

### `routeTree.gen.ts`

이 파일은 생성 파일입니다.

- 직접 수정하지 않습니다.
- 라우트 파일 구조를 바탕으로 자동 생성됩니다.

### `Link`는 가능한 한 적극적으로 사용

특히 동적 라우트는 아래 방식이 안전합니다.

```tsx
<Link to="/speakers/$slug" params={{ slug: speaker.slug }}>
  ...
</Link>
```

### API도 라우트처럼 생각하기

이 프로젝트에서는 API도 `src/routes` 안에 있습니다.

즉:

- "화면용 라우트"
- "서버 요청용 라우트"

를 같은 구조 안에서 관리합니다.

## 혼자 학습할 때 좋은 실습

### 실습 1. 새 정적 페이지 만들기

목표:

- `/study` 페이지를 직접 추가해 보기

방법:

1. `src/routes/study.tsx` 생성
2. `createFileRoute("/study")` 작성
3. `Header`에 `Link` 추가

### 실습 2. 새 동적 페이지 만들기

목표:

- `/notes/:slug` 형태 감 익히기

방법:

1. `src/routes/notes.index.tsx`
2. `src/routes/notes.$slug.tsx`

### 실습 3. loader 넣어 보기

목표:

- 페이지 진입 전에 데이터 준비하기

방법:

1. 기존 배열 데이터 하나 준비
2. `loader`에서 찾기
3. 컴포넌트에서 `Route.useLoaderData()` 사용

## 마지막 정리

처음에는 이 한 줄만 기억해도 좋습니다.

- TanStack Router는 "URL과 화면 연결"
- TanStack Start는 "그 연결을 실제 앱 수준으로 확장"

이 프로젝트에서는 그 두 가지가 `src/routes`, `src/router.tsx`, `src/routes/__root.tsx`, `src/routes/demo/prisma.tsx`에 가장 잘 드러납니다.

## 공식 문서 다시 보기

- TanStack Start Overview:
  `https://tanstack.com/start/latest/docs/framework/react/overview`
- TanStack Start Getting Started:
  `https://tanstack.com/start/latest/docs/framework/react/getting-started`
- TanStack Router Overview:
  `https://tanstack.com/router/latest/docs/framework/react/overview`
- TanStack Router Routing Concepts:
  `https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts`
