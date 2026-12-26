# Vanilla JS vs React 명령어 비교표

> 같은 일을 할 때 Vanilla JS 에서 쓰는 기본 명령과, React 에서 쓰는 방법을 나란히 비교합니다.
> 오른쪽 열은 우리 프로젝트(react_web)에서 실제로 쓰인 위치입니다.

## 1. 화면(DOM) 다루기

| 하고 싶은 일 | Vanilla JS | React | 우리 코드 예 |
|---|---|---|---|
| 요소 찾기 | `document.getElementById('list')`, `querySelector('.tab')` | 찾지 않음. JSX 로 원하는 모습을 선언 | 전 컴포넌트 |
| 요소 만들기 | `document.createElement('div')` | JSX 로 작성: `<div>...</div>` | `BookCard.jsx` |
| 화면에 붙이기 | `parent.appendChild(el)`, `append()` | `return (...)` 한 JSX 가 자동으로 화면에 | 모든 컴포넌트 |
| 앱 시작점 | HTML 에 직접 작성 | `createRoot(el).render(<App />)` | `main.jsx` |
| 글자 넣기 | `el.textContent = book.title` | `{book.title}` | `BookCard.jsx` |
| HTML 통째로 바꾸기 | `el.innerHTML = '...'` | 사용 안 함. state 가 바뀌면 자동 재렌더링 | - |
| 요소 지우기 | `el.remove()`, `innerHTML = ''` | 조건부 렌더링으로 안 그리면 사라짐 | `BookForm.jsx` 완독일 |
| 클래스 지정 | `el.className = 'btn'` | `className="btn"` | `Button.jsx` |
| 클래스 켜고 끄기 | `el.classList.add/remove/toggle('active')` | `className={isActive ? 'tab active' : 'tab'}` | `StatusFilter.jsx` |
| 인라인 스타일 | `el.style.width = '50%'` | `style={{ width: '50%' }}` (객체) | `StatsPage.jsx` 막대 |
| 속성 지정 | `btn.disabled = true`, `setAttribute()` | `disabled={loading}` | `Button.jsx` |

## 2. 이벤트

| 하고 싶은 일 | Vanilla JS | React | 우리 코드 예 |
|---|---|---|---|
| 클릭 | `btn.addEventListener('click', fn)` | `onClick={fn}` | `StarRating.jsx` |
| 입력 | `input.addEventListener('input', fn)` | `onChange={fn}` (React 는 입력할 때마다 발생) | `Input.jsx` |
| 폼 제출 | `form.addEventListener('submit', fn)` | `onSubmit={fn}` | `BookForm.jsx` |
| 새로고침 막기 | `e.preventDefault()` | `e.preventDefault()` (동일) | `BookForm.jsx` |
| 이벤트 해제 | `removeEventListener()` 직접 | 자동 정리 (컴포넌트가 사라지면 함께 해제) | - |
| 입력값 읽기 | `input.value` 를 직접 읽음 | `value={title}` + `onChange` → state 에 저장 (controlled input) | `BookForm.jsx` |
| 입력칸 비우기 | `input.value = ''` | `setTitle('')` | `02_react.html` |

## 3. 데이터(상태)와 화면 갱신

| 하고 싶은 일 | Vanilla JS | React | 우리 코드 예 |
|---|---|---|---|
| 바뀌는 데이터 저장 | `let books = [...]` 일반 변수 | `const [books, setBooks] = useState([])` | `useBooks.js` |
| 데이터 변경 | `books.push(b)` 후 **`render()` 직접 호출** | `setBooks([...books, b])` → 자동 재렌더링 | `02_react.html` |
| 부모 → 자식 데이터 전달 | 함수 인자, 전역 변수 | **props**: `<BookCard book={book} />` | `BookList.jsx` |
| 자식 → 부모 알림 | 커스텀 이벤트, 전역 변수 | **콜백 props**: `onSubmit={handleCreate}` | `BookNewPage.jsx` |
| 앱 전체 공유 데이터 | 전역 변수 `window.xxx` | **Context**: `createContext`, `useContext` | `ToastContext.jsx` |
| 계산 결과 캐싱 | 직접 변수에 저장해 두기 | `useMemo(() => ..., [deps])` | `BookListPage.jsx` |
| 함수 고정 | - | `useCallback(fn, [deps])` | `useBooks.js` |
| 같은 props 면 다시 안 그리기 | - | `React.memo(Component)` | `BookCard.jsx` |
| 로직 묶어서 재사용 | 일반 함수 | **커스텀 훅**: `useBooks()` | `hooks/` |

## 4. 반복과 조건

| 하고 싶은 일 | Vanilla JS | React | 우리 코드 예 |
|---|---|---|---|
| 목록 그리기 | `for` / `forEach` 로 `createElement` 반복 | `books.map(b => <BookCard key={b.id} book={b} />)` | `BookList.jsx` |
| 목록 항목 구분 | 필요 없음 | `key` 필수 (고유 id) | `BookList.jsx` |
| 조건에 따라 보이기 | `if` 문 + `style.display = 'none'` | `{error && <p>...</p>}` | `BookForm.jsx` |
| 둘 중 하나 보이기 | `if / else` 로 다른 요소 생성 | `{done ? '다시 읽기' : '완독!'}` (삼항) | `BookDetailPage.jsx` 삭제 확인 |
| 화면 전체 분기 | `if` 로 `innerHTML` 교체 | `if (loading) return <Loading />` (early return) | 모든 페이지 |

## 5. 생명주기와 비동기

| 하고 싶은 일 | Vanilla JS | React | 우리 코드 예 |
|---|---|---|---|
| 페이지 열리면 실행 | `DOMContentLoaded`, 스크립트 맨 아래에서 호출 | `useEffect(() => {...}, [])` | `useBooks.js` |
| 값이 바뀌면 다시 실행 | 직접 감지해서 호출 | `useEffect(() => {...}, [id])` | `useBookDetail.js` |
| 정리 작업 | 직접 해제 | `useEffect` 에서 `return () => {...}` | `useBookDetail.js` (ignore) |
| 서버 요청 | `fetch(url).then(...)` | 동일하게 `fetch` / 라이브러리 사용, 결과는 `setState` 로 | `booksApi.js` |
| 타이머 | `setTimeout`, `setInterval` | 동일 (보통 effect 안에서, cleanup 으로 해제) | `ToastContext.jsx` |
| 탭 제목 바꾸기 | `document.title = '...'` | 동일, 단 `useEffect` 안에서 | `useDocumentTitle.js` |

## 6. 페이지 이동 (React Router)

| 하고 싶은 일 | Vanilla JS / HTML | React (React Router) | 우리 코드 예 |
|---|---|---|---|
| 링크 | `<a href="/books">` (전체 새로고침) | `<Link to="/books">` (새로고침 없음) | `BookCard.jsx` |
| 현재 메뉴 강조 | 주소 확인 후 클래스 직접 추가 | `<NavLink>` 의 `isActive` | `Header.jsx` |
| 코드로 이동 | `location.href = '/books'` | `navigate('/books')` (`useNavigate`) | `BookNewPage.jsx` |
| 뒤로 가기 | `history.back()` | `navigate(-1)` | `BookNewPage.jsx` 취소 |
| 주소의 값 읽기 | `location.pathname.split('/')` | `useParams()` → `{ id }` | `BookDetailPage.jsx` |
| 현재 주소 | `location.pathname` | `useLocation().pathname` | `NotFoundPage.jsx` |
| 주소별 화면 | 페이지마다 HTML 파일 | `<Routes>` + `<Route path element>` | `App.jsx` |
| 공통 레이아웃 | 각 HTML 에 헤더 복사 | `<Outlet />` | `Layout.jsx` |

## 7. 문법 차이 (HTML vs JSX)

| HTML | JSX | 이유 |
|---|---|---|
| `class="btn"` | `className="btn"` | `class` 는 JS 예약어 |
| `for="title"` (label) | `htmlFor="title"` | `for` 도 JS 예약어 |
| `onclick="go()"` (문자열) | `onClick={go}` (함수) | 카멜 표기, 함수를 직접 전달 |
| `style="width:50%"` | `style={{ width: '50%' }}` | 스타일은 JS 객체 |
| `<input>` | `<input />` | 모든 태그를 닫아야 함 |
| `<!-- 주석 -->` | `{/* 주석 */}` | JS 주석 문법 |
| 여러 요소를 나란히 반환 가능 | 하나로 감싸야 함: `<>...</>` (Fragment) | 컴포넌트는 하나의 결과만 반환 |

## 한 줄 요약

- **Vanilla JS**: "요소를 **찾고 → 만들고 → 붙이고 → 고친다**" (개발자가 DOM 을 직접 조작)
- **React**: "**state 를 바꾼다** → 화면은 React 가 알아서" (개발자는 데이터와 결과 모습만 선언)
