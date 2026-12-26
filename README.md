# 📚 나의 독서 기록 (React SPA)

읽고 싶은 책 / 읽는 중인 책 / 완독한 책을 기록하고 별점과 감상을 남기는 React SPA입니다.
"사용자 이벤트 → 상태 변화 → 렌더링 변화" 흐름과 컴포넌트 설계, 비동기 데이터 처리를 학습하기 위한 미션 결과물입니다.

- 배포 URL: https://react-web-ecru.vercel.app
- GitHub: https://github.com/chalee-victory/react_web

## 배포 환경 CRUD 동작 확인

배포 URL(https://react-web-ecru.vercel.app)에서 목록 조회, 등록, 수정, 삭제가 Supabase 원격 데이터 기준으로 동작하는 것을 직접 확인한 화면입니다.
Vercel 대시보드에 환경변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)를 등록한 뒤 재배포한 상태에서 촬영했습니다.

| 단계 | 확인 내용 | 화면 |
|---|---|---|
| 1. 목록 조회 (Read) | `/books` 에서 Supabase 의 책 목록이 카드로 표시됨 | [01_list.png](docs/screenshots/01_list.png) |
| 2. 등록 (Create) | `/books/new` 에서 저장 → 새 책(`/books/6`)의 상세 페이지로 이동 | [02_create.png](docs/screenshots/02_create.png) |
| 3. 수정 (Update) | `/books/:id/edit` 에서 수정 완료 → 별점(5→4)과 감상 변경이 상세 페이지에 반영 | [03_update.png](docs/screenshots/03_update.png) |
| 4. 삭제 (Delete) | 상세에서 삭제 확인 → `/books` 로 이동, 해당 책이 목록에서 사라짐 (전체 5 → 4) | [04_delete.png](docs/screenshots/04_delete.png) |

### 1. 목록 조회
![배포 사이트 목록 화면](docs/screenshots/01_list.png)

### 2. 등록 직후 상세 화면
![배포 사이트 등록 결과](docs/screenshots/02_create.png)

### 3. 수정 후 상세 화면
![배포 사이트 수정 결과](docs/screenshots/03_update.png)

### 4. 삭제 후 목록 화면
![배포 사이트 삭제 결과](docs/screenshots/04_delete.png)

## 재사용 컴포넌트 목록 (prop 을 받는 컴포넌트 16개)

모두 `src/components/` 에 있으며, 받은 prop 에 따라 표시나 동작이 달라집니다. 페이지 컴포넌트(`src/pages/`)와 분리되어 있고, Supabase 를 직접 호출하지 않습니다.
(이 밖에 prop 이 없는 레이아웃 컴포넌트 `Layout`, `Header` 2개가 더 있어 `components/` 의 파일은 모두 18개입니다.)

| # | 컴포넌트 | 파일 | 받는 prop | prop 에 따라 달라지는 점 | 쓰이는 곳 |
|---|---|---|---|---|---|
| 1 | `Button` | `src/components/Button.jsx` | `variant`, `loading`, `loadingText`, `disabled`, `type`, `onClick` | primary/secondary/danger 색상, 제출 중 스피너 + 비활성화 | `BookForm`, `ErrorState`, `BookDetailPage` |
| 2 | `FormField` | `src/components/FormField.jsx` | `label`, `htmlFor`, `required`, `error`, `hint`, `children` | 라벨, 필수 표시(*), 에러 메시지 표시 | `Input`, `Textarea`, `Select`, `BookForm` |
| 3 | `Input` | `src/components/Input.jsx` | `label`, `name`, `value`, `onChange`, `error`, `required`, `type` | controlled input, 에러 시 빨간 테두리 | `BookForm` |
| 4 | `Textarea` | `src/components/Textarea.jsx` | `label`, `name`, `value`, `onChange`, `error`, `maxLength`, `rows` | 글자 수 카운터, 초과 시 경고 색 | `BookForm` |
| 5 | `Select` | `src/components/Select.jsx` | `label`, `name`, `value`, `onChange`, `options` | options 배열로 선택지 생성 | `BookForm` |
| 6 | `StarRating` | `src/components/StarRating.jsx` | `value`, `onChange`, `size` | `onChange` 가 있으면 클릭 입력용, 없으면 읽기 전용 | `BookForm`, `BookCard`, `BookDetailPage`, `StatsPage` |
| 7 | `StatusBadge` | `src/components/StatusBadge.jsx` | `status` | 읽고 싶음/읽는 중/완독 문구와 색 | `BookCard`, `BookDetailPage` |
| 8 | `BookCard` | `src/components/BookCard.jsx` | `book` | 책 정보 카드 (`React.memo` 적용) | `BookList`, `BookForm`(미리보기) |
| 9 | `BookList` | `src/components/BookList.jsx` | `books` | 책 배열을 카드 그리드로 렌더링 | `BookListPage` |
| 10 | `BookForm` | `src/components/BookForm.jsx` | `initialValues`, `onSubmit`, `onCancel`, `submitLabel` | 빈 값이면 등록, 기존 값이면 수정 폼 | `BookNewPage`, `BookEditPage` |
| 11 | `StatusFilter` | `src/components/StatusFilter.jsx` | `value`, `onChange`, `counts` | 선택된 탭 강조, 탭별 개수 표시 | `BookListPage` |
| 12 | `SearchBox` | `src/components/SearchBox.jsx` | `value`, `onChange`, `placeholder` | 검색어 controlled input | `BookListPage` |
| 13 | `Loading` | `src/components/Loading.jsx` | `message` | 화면별 로딩 문구 | `BookListPage`, `BookDetailPage`, `BookEditPage`, `StatsPage` |
| 14 | `ErrorState` | `src/components/ErrorState.jsx` | `message`, `detail`, `onRetry` | 에러 문구, "다시 시도" 버튼 표시 여부 | `BookListPage`, `BookDetailPage`, `BookEditPage`, `StatsPage` |
| 15 | `EmptyState` | `src/components/EmptyState.jsx` | `message`, `icon`, `action` | 빈 상태 문구, 아이콘, 이동 버튼 | `BookListPage`, `BookDetailPage`, `BookEditPage`, `StatsPage`, `NotFoundPage` |
| 16 | `Toast` | `src/components/Toast.jsx` | `message`, `type`, `onClose` | 성공/실패 색상, 닫기 | `ToastContext` (저장·삭제 알림) |

## 기술 스택

| 영역 | 사용 기술 | 버전 |
|---|---|---|
| UI 라이브러리 | React (JavaScript) | 19.3 |
| 빌드 도구 / 개발 서버 | Vite (+ `@vitejs/plugin-react`) | 8.4 |
| 라우팅 | React Router | 8.5 |
| 백엔드(DB) | Supabase (`@supabase/supabase-js`) | 2.120 |
| 스타일 | 순수 CSS (`src/index.css`) | - |
| 코드 검사 | oxlint | 1.x |
| 배포 | Vercel (`vercel.json`) / Netlify (`public/_redirects`) | - |

### 전체 구조 한눈에 보기

```
[브라우저]
  └─ React 앱 (Vite 가 빌드)
       ├─ React Router : 주소(URL) → 어떤 페이지를 보여줄지 결정
       ├─ pages/       : 화면 단위 컴포넌트
       ├─ components/  : 재사용 UI 조각
       ├─ hooks/       : 데이터 조회 + 로딩/에러 상태 관리
       └─ lib/booksApi : supabase-js 로 요청 ──────▶ [Supabase]
                                                    └─ PostgreSQL `books` 테이블
```

### 1. React 19 — 화면(UI)을 만드는 라이브러리

**무엇인가?** 화면을 "컴포넌트"라는 작은 조각으로 나누고, 데이터(state)가 바뀌면 화면을 자동으로 다시 그려주는 UI 라이브러리입니다. "어떻게 바꿀지"를 명령하는 대신 "state 가 이럴 때 화면은 이렇다"를 선언하는 **선언적 UI** 방식입니다.

**이 프로젝트에서 어떻게 쓰였나?**
- **컴포넌트 분리**: `pages/`(라우트 화면 7개)와 `components/`(재사용 UI 18개)로 나눔
- **`useState`**: 폼 입력값(`BookForm`), 목록/상세 데이터, 로딩/에러, 필터·검색어(`BookListPage`), 삭제 확인 단계(`BookDetailPage`)
- **`useEffect`**: 페이지 진입 시, 또는 주소의 `id` 가 바뀔 때 Supabase 에서 데이터 조회(`useBookDetail`)
- **커스텀 훅**: `useBooks`, `useBookDetail` 로 "조회 + 로딩/에러 상태" 로직을 페이지 밖으로 분리
- **props / 콜백 props**: `BookForm` 은 `onSubmit` 을 받아 검증만 하고, 실제 저장과 이동은 부모 페이지가 담당(상태 끌어올리기)
- **Context API**: `ToastContext` 로 저장/삭제 알림을 앱 전체에서 공유
- **성능 최적화**: `useMemo`(필터링·통계 계산), `useCallback`(refetch, showToast), `React.memo`(`BookCard`)

### 2. Vite — 개발 서버이자 빌드 도구

**무엇인가?** React 코드(`.jsx`)를 브라우저가 이해하는 JavaScript 로 변환하고, 개발 중에는 빠른 개발 서버를, 배포 때는 최적화된 결과물을 만들어 주는 도구입니다. 예전에 쓰던 Create React App(CRA)은 2025년에 지원이 종료되어, 현재는 Vite 가 React 프로젝트의 표준 시작 도구입니다.

**이 프로젝트에서 어떻게 쓰였나?**
- `npm run dev` → `vite` : http://localhost:5173 개발 서버, 저장하면 새로고침 없이 바로 반영(HMR)
- `npm run build` → `vite build` : 코드를 압축·최적화해 배포용 `dist/` 폴더 생성 (Vercel 이 배포 때 실행)
- **환경변수**: `.env` 의 `VITE_` 로 시작하는 값만 `import.meta.env.VITE_SUPABASE_URL` 처럼 코드에서 읽을 수 있음 (`src/lib/supabase.js`)
- 설정 파일: `vite.config.js` (React 플러그인 등록)

### 3. React Router 8 — 페이지 이동(라우팅)

**무엇인가?** 서버에서 새 페이지를 받아오지 않고도, 주소(URL)에 따라 다른 컴포넌트를 보여주는 라이브러리입니다. 이것 덕분에 하나의 HTML 로 여러 페이지처럼 동작하는 **SPA(Single Page Application)** 가 됩니다. 버튼을 눌렀을 때 화면이 "스르륵" 바뀌는 이유입니다.

**이 프로젝트에서 어떻게 쓰였나?**
- `<BrowserRouter>`, `<Routes>`, `<Route>` : `App.jsx` 에서 주소 → 페이지 7개 연결, `path="*"` 로 Not Found 처리
- **레이아웃 라우트 + `<Outlet />`** : `Layout` 컴포넌트가 모든 페이지에 공통 헤더를 붙임
- `<NavLink>` : 현재 페이지 메뉴를 자동 강조 (`Header`)
- `<Link>` : 카드 클릭 시 `/books/:id` 로 이동 (`BookCard`)
- `useParams()` : `/books/3` 에서 `id = 3` 을 읽어 상세 조회 (`BookDetailPage`, `BookEditPage`)
- `useNavigate()` : 저장 성공 → 상세로, 삭제 성공 → 목록으로 이동
- `useLocation()` : Not Found 페이지에서 잘못 입력한 주소 표시

### 4. Supabase — 백엔드(데이터베이스)

**무엇인가?** PostgreSQL 데이터베이스를 클라우드로 제공하고, 테이블을 만들면 REST API 를 자동으로 만들어 주는 서비스(BaaS, Backend as a Service)입니다. 백엔드 서버를 직접 만들지 않고도 프론트엔드에서 바로 데이터를 저장·조회할 수 있습니다.

**이 프로젝트에서 어떻게 쓰였나?**
- **테이블**: `books` (id, title, author, status, rating, review, finished_at, created_at) — `supabase/schema.sql`
- **RLS 정책**: 학습용으로 누구나 읽기/쓰기 허용 (정책이 없으면 에러 없이 빈 배열이 돌아옴)
- **클라이언트 생성**: `src/lib/supabase.js` 에서 URL 과 공개 키(publishable/anon)로 `createClient`
- **CRUD 함수**: `src/lib/booksApi.js`

| 기능 | 함수 | supabase-js 코드 |
|---|---|---|
| 목록 조회 | `fetchBooks()` | `.from('books').select('*').order('created_at')` |
| 상세 조회 | `fetchBook(id)` | `.select('*').eq('id', id).maybeSingle()` |
| 등록 | `createBook(values)` | `.insert(values).select().single()` |
| 수정 | `updateBook(id, values)` | `.update(values).eq('id', id)` |
| 삭제 | `deleteBook(id)` | `.delete().eq('id', id)` |

- Supabase 는 실패해도 예외를 던지지 않고 `{ data, error }` 를 돌려주므로, `unwrap()` 함수에서 error 를 예외로 바꿔 화면의 에러 상태(`ErrorState`, 폼 상단 메시지)로 연결합니다.

### 5. 데이터 흐름 예시: "새 기록 등록" 하나가 동작하는 과정

```
① React Router : /books/new 접속 → BookNewPage 렌더링
② React        : BookForm 의 입력값이 useState 에 저장 (controlled input)
                 입력할 때마다 카드 미리보기·글자 수가 즉시 변경
③ 이벤트       : [등록하기] 클릭 → e.preventDefault() → validateBook() 검증
                 실패 → 필드 아래 에러 메시지 / 성공 → submitting=true (버튼 "저장 중…")
④ Supabase     : createBook() → books 테이블에 insert
⑤ 결과 렌더링  : 성공 → 토스트 알림 + navigate('/books/새id') 로 상세 화면
                 실패 → 폼 상단에 "저장에 실패했습니다" 표시
```

## 로컬 실행 방법

```bash
# 1) 의존성 설치
npm install

# 2) 환경변수 파일 만들기 (.env.example 복사 후 값 채우기)
#    Windows PowerShell: copy .env.example .env
cp .env.example .env

# 3) 개발 서버 실행 → http://localhost:5173
npm run dev

# 빌드 / 빌드 결과 미리보기
npm run build
npm run preview
```

## Supabase 설정

1. https://supabase.com 에서 새 프로젝트 생성
2. **SQL Editor** 에 `supabase/schema.sql` 내용을 붙여넣고 **Run** (테이블 + 학습용 RLS 정책 + 샘플 데이터)
3. **Project Settings → API** 에서 `Project URL`, `anon`(또는 publishable) 키를 복사해 `.env` 에 입력

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxx
```

> `.env` 는 `.gitignore` 에 포함되어 GitHub에 올라가지 않습니다. `service_role` 키는 절대 프론트엔드에 넣지 마세요.

## 배포 (Vercel)

1. GitHub에 푸시 → Vercel에서 레포 Import (Framework: Vite 자동 인식)
2. **Settings → Environment Variables** 에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 등록
3. 환경변수 등록 후 **Redeploy** (Vite 환경변수는 빌드 시점에 코드에 들어가므로 재배포 필요)
4. `vercel.json` 의 rewrite 설정으로 `/books/3` 같은 주소에서 새로고침해도 404가 나지 않습니다.

## 라우트 (7개)

| 경로 | 페이지 | 설명 |
|---|---|---|
| `/` | HomePage | 소개, 주요 이동 버튼 |
| `/books` | BookListPage | 목록 + 상태 필터 + 검색 |
| `/books/new` | BookNewPage | 새 기록 등록 폼 |
| `/books/:id` | BookDetailPage | 상세 + 삭제 |
| `/books/:id/edit` | BookEditPage | 수정 폼 (기존 값 채움) |
| `/stats` | StatsPage | 상태별 개수, 평균 별점 |
| `*` | NotFoundPage | 잘못된 주소 |

## 폴더 구조

```
src/
├─ App.jsx              # 라우트 정의
├─ main.jsx             # 진입점
├─ index.css            # 전체 스타일
├─ lib/                 # React 와 무관한 로직
│  ├─ supabase.js       #   Supabase 클라이언트 (환경변수)
│  ├─ booksApi.js       #   CRUD 함수 (fetchBooks, fetchBook, createBook, updateBook, deleteBook)
│  └─ bookUtils.js      #   상수, 폼 검증(validateBook), 변환 함수
├─ hooks/               # 커스텀 훅
│  ├─ useBooks.js       #   목록 조회 { books, loading, error, refetch }
│  ├─ useBookDetail.js  #   상세 조회 (id 의존, 경쟁 상태 방지)
│  └─ useDocumentTitle.js
├─ context/
│  └─ ToastContext.jsx  # [보너스] 전역 알림 상태
├─ components/          # 재사용 UI 컴포넌트 (18개)
│  ├─ Layout, Header
│  ├─ Button, FormField, Input, Textarea, Select, SearchBox
│  ├─ StarRating, StatusBadge, StatusFilter
│  ├─ BookCard, BookList, BookForm
│  └─ Loading, ErrorState, EmptyState, Toast
└─ pages/               # 라우트 단위 화면 (7개)
```

**컴포넌트 분리 기준**
1. 라우트 하나 = `pages/` 의 페이지 컴포넌트 (데이터 조회·저장·이동 담당)
2. 두 번 이상 쓰이는 화면 조각 = `components/` (props 로만 동작, Supabase 를 직접 호출하지 않음)
3. 서버 통신은 `lib/booksApi.js` → `hooks/` → `pages/` 순으로만 흐름

## 미션 요구사항 대응

| 요구사항 | 구현 위치 |
|---|---|
| 라우트 5개 이상 + Not Found | `App.jsx` (7개) |
| 공통 레이아웃 | `Layout` + `<Outlet />`, `Header` 의 `NavLink` |
| 재사용 컴포넌트 8개 이상 | `components/` 18개 |
| 커스텀 훅 | `useBooks`, `useBookDetail` |
| Controlled input | `BookForm` 의 `values` state |
| 로딩/에러/빈 상태 통일 | `Loading`, `ErrorState`, `EmptyState` 를 모든 페이지에서 사용 |
| 폼 검증 / 에러 표시 | `validateBook` → 필드 아래 메시지 + 상단 안내 |
| 제출 중 상태 | `Button` 의 `loading` prop (비활성화 + 스피너) |
| 요청 실패 표시 | 폼 상단 / 삭제 영역의 에러 메시지 |

**상태 → 렌더링 변화 지점**
1. 상태 탭 클릭 / 검색어 입력 → 목록이 즉시 필터링 (`BookListPage`)
2. 폼 입력 → 오른쪽 카드 미리보기와 글자 수가 실시간 변경 (`BookForm`)
3. 읽기 상태를 "완독"으로 바꾸면 완독일 입력칸이 나타남 (`BookForm`)
4. 별 클릭 → 별점 표시 변경 (`StarRating`)
5. 저장/삭제 성공 → 토스트 알림 표시 (`ToastContext`)
6. 삭제 클릭 → "정말 삭제할까요?" 확인 단계로 버튼 영역 변경 (`BookDetailPage`)

## 보너스

- **전역 상태**: `ToastContext` 로 알림을 전역 관리
- **성능 최적화**: `useMemo`(필터링, 통계 계산), `useCallback`(refetch, showToast), `React.memo`(`BookCard`)
- 인증/보호 라우트: 미구현 (추후 Supabase Auth 로 추가 가능)
