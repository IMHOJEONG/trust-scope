# 01. TanStack Start 입문

## TanStack Start가 뭔가요?

TanStack Start는 React 앱을 만들 때 필요한 라우팅, SSR, 서버 코드 연결, 데이터 로딩 흐름을 하나의 개발 방식으로 묶어 주는 프레임워크입니다.

쉽게 말하면:

- 화면 이동은 TanStack Router가 담당하고
- TanStack Start는 그 위에 서버 렌더링과 서버 함수 같은 앱 기능을 더해줍니다.

이 프로젝트에서는 그 구조가 이미 들어 있습니다.

## 처음에는 이렇게 이해하면 됩니다

`TanStack Router`

- URL과 화면을 연결합니다.
- 중첩 라우트, 동적 파라미터, 로더 같은 기능이 있습니다.

`TanStack Start`

- Router를 실제 앱 프레임워크로 쓰기 좋게 감싸 줍니다.
- 서버에서 데이터를 읽고, 클라이언트로 넘기고, 서버 함수를 호출하는 흐름을 자연스럽게 만듭니다.

## 이 프로젝트에서 Start의 흔적

### 1. 라우터 생성

파일: `src/router.tsx`

- `createTanStackRouter(...)`로 라우터를 만듭니다.
- `routeTree.gen.ts`를 사용해 파일 기반 라우트를 실제 라우터 트리로 연결합니다.

### 2. 루트 문서 셸

파일: `src/routes/__root.tsx`

- 전체 HTML 문서 구조를 정의합니다.
- 공통 `Header`, `Footer`, 전역 CSS, devtools가 여기서 연결됩니다.

### 3. 서버 함수

파일: `src/routes/demo/prisma.tsx`

- `createServerFn`을 사용해서 서버에서 실행될 함수를 정의합니다.
- 이 함수는 React 컴포넌트에서 직접 호출하지만, 실제 실행은 서버에서 됩니다.

## TanStack Start에서 자주 만나는 개념

### `createFileRoute`

각 라우트 파일이 자기 자신을 라우트로 등록합니다.

예:

```tsx
export const Route = createFileRoute("/")({
  component: HomePage,
})
```

의미:

- `/` 경로에 들어오면 `HomePage`를 렌더링합니다.

### `loader`

화면이 뜨기 전에 필요한 데이터를 준비합니다.

예:

```tsx
export const Route = createFileRoute("/demo/prisma")({
  loader: async () => await getTodos(),
})
```

처음에는 이렇게 이해하면 충분합니다.

- "페이지 렌더링 전에 데이터 미리 가져오기"

### `createServerFn`

클라이언트 코드에서 서버 로직을 안전하게 호출할 수 있게 해줍니다.

예:

```tsx
const createTodo = createServerFn({
  method: "POST",
})
  .validator((data: { title: string }) => data)
  .handler(async ({ data }) => {
    return await prisma.todo.create({ data })
  })
```

이 패턴이 중요한 이유:

- 브라우저에서 직접 DB를 만지지 않습니다.
- 서버 함수 안에서 DB, 인증, 외부 API 호출을 처리합니다.

## 왜 초보자에게 좋은가요?

- 라우팅과 데이터 흐름이 분리되어 있지 않고 자연스럽게 연결됩니다.
- 파일 구조만 봐도 어느 URL이 어느 화면인지 이해하기 쉽습니다.
- 서버 로직과 화면 로직을 같은 프로젝트 문맥에서 관리하기 편합니다.

## 처음 공부할 때의 포인트

1. `src/routes` 폴더 구조부터 읽습니다.
2. 그다음 `src/router.tsx`를 봅니다.
3. `__root.tsx`가 앱 전체 셸이라는 점을 이해합니다.
4. 이후 `loader`와 `createServerFn`의 차이를 구분합니다.

## 헷갈리기 쉬운 점

### Q. Start와 Router는 같은 건가요?

아니요.

- Router는 라우팅 라이브러리
- Start는 Router를 기반으로 한 앱 프레임워크

### Q. Next.js처럼 생각해도 되나요?

대략 비슷한 면은 있지만, 구현 철학은 다릅니다.

- Next.js는 프레임워크 전체 묶음 느낌이 강하고
- TanStack Start는 Router 중심의 조합형 구조를 더 강하게 느낄 수 있습니다.

## 다음 문서

다음은 `02-tanstack-router-basics.md`를 읽으면 됩니다.
