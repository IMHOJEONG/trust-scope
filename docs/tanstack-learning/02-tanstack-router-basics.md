# 02. TanStack Router 입문

## TanStack Router를 한 문장으로

TanStack Router는 타입 안정성이 강한 React 라우터입니다.

초보자 관점에서는 이렇게 이해하면 좋습니다.

- URL이 바뀌면 어떤 화면이 나와야 하는지 결정하고
- 그 화면이 필요로 하는 데이터 준비까지 연결해 주는 도구

## 이 프로젝트에서 라우트는 어디에 있나요?

`src/routes`

이 폴더 아래 파일 이름이 경로가 됩니다.

예:

- `src/routes/index.tsx` -> `/`
- `src/routes/about.tsx` -> `/about`
- `src/routes/talks.index.tsx` -> `/talks`
- `src/routes/talks.$slug.tsx` -> `/talks/:slug`
- `src/routes/api.remy-chat.ts` -> `/api/remy-chat`

## 파일 기반 라우팅 읽는 법

### `index`

`index.tsx`는 해당 경로의 기본 페이지입니다.

예:

- `src/routes/index.tsx`는 홈

### `.index`

상위 세그먼트가 이미 있을 때 그 경로의 기본 페이지를 뜻합니다.

예:

- `src/routes/talks.index.tsx`는 `/talks`

### `$slug`

동적 파라미터입니다.

예:

- `src/routes/talks.$slug.tsx`
- URL 예시: `/talks/croissant-lamination-secrets`

여기서 `slug` 값은 라우트 코드에서 `params.slug`로 읽습니다.

## 실제 동적 라우트 예제

파일: `src/routes/talks.$slug.tsx`

핵심 부분:

```tsx
export const Route = createFileRoute("/talks/$slug")({
  loader: async ({ params }) => {
    const talk = allTalks.find((t: Talk) => t.slug === params.slug)
    ...
  },
})
```

의미:

- `/talks/아무값`
- 여기서 `아무값`이 `params.slug`
- 그 값으로 실제 데이터를 찾음

## `Link`가 중요한 이유

TanStack Router에서는 일반 `<a>`보다 `<Link>`를 자주 씁니다.

이유:

- 타입 안전성
- SPA 네비게이션
- 프리로드와 연계 가능

예:

```tsx
<Link to="/talks">View Sessions</Link>
```

동적 파라미터는 이렇게 씁니다.

```tsx
<Link to="/speakers/$slug" params={{ slug: speaker.slug }}>
  ...
</Link>
```

이 방식의 장점:

- 경로 문자열을 직접 이어붙이는 실수를 줄입니다.
- 라우트 정의와 실제 이동 코드가 타입으로 연결됩니다.

## `loader`는 Router 학습의 핵심

Router를 배울 때 가장 중요한 개념 중 하나가 `loader`입니다.

`loader`는 보통 이런 역할을 합니다.

- 페이지가 렌더링되기 전에 데이터 읽기
- URL 파라미터 기반으로 데이터 조회
- 필요한 값이 없으면 에러 처리

이 프로젝트의 `talks.$slug.tsx`는 좋은 예제입니다.

## 중첩 라우트는 어떻게 생각하면 되나요?

처음에는 아주 단순하게 보면 됩니다.

- 루트 레이아웃이 있고
- 그 안에 개별 페이지가 들어간다

이 프로젝트에서는 `src/routes/__root.tsx`가 최상단 공통 셸입니다.

즉:

- `Header`
- `Footer`
- 공통 문서 구조

를 모든 페이지에 감싸 주는 부모 라우트라고 생각하면 됩니다.

## 이 프로젝트에서 먼저 읽어볼 라우트

### 쉬운 순서

1. `src/routes/index.tsx`
2. `src/routes/about.tsx`
3. `src/routes/talks.index.tsx`
4. `src/routes/talks.$slug.tsx`

이 순서가 좋은 이유:

- 정적 페이지 -> 목록 페이지 -> 동적 상세 페이지 순서로 난이도가 올라갑니다.

## 초보자가 자주 헷갈리는 점

### Q. `createFileRoute("/talks/$slug")`의 문자열은 왜 또 쓰나요?

파일 이름만으로도 경로를 유추할 수 있지만, 라우트 정의에서 경로를 명시해 두면 타입 시스템과 연결이 더 분명해집니다.

### Q. `params`는 어디서 오나요?

Router가 URL을 읽어서 넣어 줍니다.

예:

- URL: `/talks/the-science-of-sugar`
- `params.slug`: `"the-science-of-sugar"`

### Q. API 라우트도 같은 폴더에 두나요?

이 프로젝트는 그렇습니다.

예:

- `src/routes/api.remy-chat.ts`

즉 화면 라우트와 API 라우트를 비슷한 문맥 안에서 관리합니다.

## 다음 문서

이제 `03-project-map.md`를 읽으면, 현재 프로젝트에서 TanStack Start/Router가 실제로 어디서 어떻게 연결되는지 한 번에 잡을 수 있습니다.
