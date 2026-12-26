# 01_vanilla.html 단위별 해설

> 파일 위치: `react_web/docs/compare/01_vanilla.html`
> VS Code 에서 이 해설과 원본을 나란히 열고(`Ctrl+\` 로 화면 분할) 위에서부터 따라 읽으세요.

---

## 전체 뼈대

```
<!DOCTYPE html>          ← ① 문서 종류 선언
<html lang="ko">         ← ② 문서 전체를 감싸는 뿌리
  <head> ... </head>     ← ③ 머리: 화면에 안 보이는 "설정 정보"
  <body>                 ← ④ 몸통: 화면에 보이는 내용
     화면 요소들 (h1, form, div, p, ul)
     <script> ... </script>   ← ⑤ 동작(JavaScript)
  </body>
</html>
```

HTML 파일은 **"설정(head) + 내용(body) + 동작(script)"** 세 덩어리로 생각하면 쉽습니다.

---

## ① 문서 종류 선언

```html
<!DOCTYPE html>
```
- "이 문서는 최신 HTML(HTML5) 규칙으로 해석해 주세요"라는 브라우저용 안내문입니다.
- 없으면 브라우저가 옛날 호환 모드로 해석해서 화면이 조금씩 다르게 보일 수 있습니다.
- 태그가 아니라 **선언**이라서 닫는 짝이 없습니다.

## ② html 태그

```html
<html lang="ko">
```
- 문서 전체를 감싸는 **최상위 상자**입니다. 모든 내용은 이 안에 들어갑니다.
- `lang="ko"`: "이 문서는 한국어"라고 알려줍니다. 화면 낭독기(시각장애인용)가 한국어로 읽고, 번역기와 검색엔진도 이 정보를 씁니다.

## ③ head (머리) — 화면에 안 보이는 설정

```html
<head>
  <meta charset="UTF-8" />
  <title>① 일반 HTML + JavaScript</title>
  <link rel="stylesheet" href="common.css" />
</head>
```

| 줄 | 의미 | 없으면? |
|---|---|---|
| `<meta charset="UTF-8" />` | 글자 인코딩을 UTF-8 로 지정 | 한글이 `ê¸€ìž` 처럼 깨질 수 있음 |
| `<title>...</title>` | 브라우저 **탭에 보이는 제목** | 탭에 파일 이름이 표시됨 |
| `<link rel="stylesheet" href="common.css" />` | 같은 폴더의 `common.css` 디자인 파일을 불러옴 | 디자인 없는 맨 HTML 로 보임 |

- `meta`, `link` 는 내용이 없는 태그라서 `/>` 로 바로 닫습니다.
- 참고: 우리 React 프로젝트의 `index.html` 에도 똑같은 head 가 있습니다. React 를 써도 이 부분은 그대로 HTML 입니다.

## ④ body (몸통) — 화면에 보이는 내용

body 안의 요소들은 **위에서 아래 순서대로** 화면에 쌓입니다.

### 4-1. 제목
```html
<h1>📚 독서 목록 (일반 HTML/JS)</h1>
```
- `h1` = 가장 큰 제목(Heading 1). `h1`~`h6` 까지 있고 숫자가 작을수록 큽니다.
- 한 페이지에 `h1` 은 보통 하나만 씁니다.

### 4-2. 입력 폼
```html
<form id="form">
  <input id="title" placeholder="책 제목" />
  <button class="primary">추가</button>
</form>
<p id="error" class="error"></p>
```
- `form`: 입력 묶음. 안의 버튼을 누르거나 Enter 를 치면 **submit(제출) 이벤트**가 발생합니다.
- `input`: 한 줄 입력칸. `placeholder` 는 비어 있을 때 흐리게 보이는 안내 문구입니다.
- `button`: form 안의 버튼은 기본적으로 **제출 버튼**입니다.
- `p id="error"`: 지금은 **비어 있는 문단**입니다. 나중에 JS 가 에러 문구를 채워 넣을 "빈 자리"입니다.
- **`id` 의 역할**: JS 가 `document.getElementById('title')` 로 이 요소를 **찾기 위한 이름표**입니다. 한 페이지에서 겹치면 안 됩니다.
- **`class` 의 역할**: CSS 가 디자인을 입히기 위한 이름표입니다. (`common.css` 의 `button.primary`, `.error`) 여러 요소가 같은 class 를 가질 수 있습니다.

### 4-3. 필터 탭
```html
<div class="tabs">
  <button data-filter="all" class="active">전체</button>
  <button data-filter="reading">읽는 중</button>
  <button data-filter="done">완독</button>
</div>
```
- `div`: 의미 없는 **묶음 상자**. 여기서는 버튼 3개를 가로로 정렬하려고 묶었습니다.
- `data-filter="..."`: **`data-` 로 시작하는 사용자 정의 속성**입니다. 버튼마다 "나는 어떤 필터인지"를 적어 두고, JS 에서 `btn.dataset.filter` 로 읽습니다.
- `class="active"`: 처음에는 "전체" 탭이 선택된 상태로 보이게 합니다.

### 4-4. 개수와 목록 자리
```html
<p class="count" id="count"></p>
<ul id="list"></ul>
```
- 둘 다 **비어 있습니다.** 책 목록과 개수는 데이터에 따라 바뀌므로 HTML 에 직접 쓰지 않고, JS 가 채웁니다.
- `ul` = 순서 없는 목록(Unordered List). 안에 `li`(List Item) 들이 들어갑니다.

> 💡 **핵심 포인트**: HTML 에는 **"자리(빈 상자)"만** 만들어 두고, **"내용"은 JS 가 채우는 구조**입니다. 이 "채우는 일"을 개발자가 직접 하느냐(Vanilla), React 가 하느냐가 둘의 차이입니다.

## ⑤ script — 동작(JavaScript)

script 는 body 의 **맨 아래**에 있습니다. 이유: 브라우저는 위에서부터 읽기 때문에, script 가 위에 있으면 아직 만들어지지 않은 `#list`, `#form` 을 찾지 못해 에러가 납니다.

script 안은 다시 4단계로 나뉩니다.

### 5-1. 데이터
```js
let books = [
  { id: 1, title: '클린 코드', done: true },
  { id: 2, title: '모던 자바스크립트 Deep Dive', done: false },
];
let filter = 'all';
let nextId = 3;
```
- `books`: 책 목록 데이터. 배열 `[ ]` 안에 객체 `{ }` 가 들어 있습니다.
- `filter`: 현재 선택된 탭 (`'all'`, `'reading'`, `'done'`)
- `nextId`: 새 책에 붙일 번호
- `let`: 나중에 값을 바꿀 수 있는 변수. (`const` 는 못 바꿈)
- **React 로 치면** 이 세 변수가 `useState` 로 만드는 **state** 입니다.

### 5-2. render() — 화면을 직접 다시 그리는 함수
이 파일의 **핵심**입니다. 데이터를 보고 화면을 처음부터 다시 만듭니다.

```js
function render() {
  const list = document.getElementById('list');
  list.innerHTML = '';                       // ① 기존 목록 전부 지우기
```
**① 지우기**: 이전 화면이 남아 있으면 중복되므로 목록 상자를 비웁니다.

```js
  const visible = books.filter((b) =>
    filter === 'all' ? true : filter === 'done' ? b.done : !b.done,
  );
```
**보여줄 책 고르기**: `filter()` 는 조건이 참인 항목만 남긴 **새 배열**을 만듭니다.
- 전체 → 모두 / 완독 → `done` 이 true 인 책 / 읽는 중 → `done` 이 false 인 책
- `조건 ? A : B` 는 **삼항 연산자**로 "조건이 참이면 A, 아니면 B" 입니다.

```js
  if (visible.length === 0) {
    list.innerHTML = '<li class="empty">표시할 데이터가 없습니다.</li>';
  }
```
**빈 상태**: 보여줄 책이 0권이면 안내 문구를 넣습니다.

```js
  visible.forEach((book) => {
    const li = document.createElement('li');     // ② 요소 만들기
    if (book.done) li.classList.add('done');     //    완독이면 취소선 클래스

    const span = document.createElement('span');
    span.textContent = book.title;               //    제목 글자 넣기

    const toggle = document.createElement('button');
    toggle.textContent = book.done ? '다시 읽기' : '완독!';
    toggle.addEventListener('click', () => {     // ③ 이벤트 연결
      book.done = !book.done;                    //    데이터 바꾸고
      render();                                  //    ★ 화면 다시 그리기 (직접!)
    });

    const del = document.createElement('button');
    del.textContent = '삭제';
    del.addEventListener('click', () => {
      books = books.filter((b) => b.id !== book.id); // 그 책만 빼고 새 배열
      render();                                       // ★ 또 직접 호출
    });

    li.append(span, toggle, del);                // ④ li 안에 세 요소 넣기
    list.appendChild(li);                        //    ul 에 li 붙이기
  });
```
**책 한 권마다 반복**하면서:
- **② 만들기**: `createElement` 로 `li`, `span`, `button` 을 하나씩 만듭니다.
- **③ 이벤트 연결**: 버튼마다 `addEventListener('click', ...)` 로 "눌리면 할 일"을 붙입니다.
- **④ 붙이기**: `append`, `appendChild` 로 조립해서 화면에 붙입니다.
- `!book.done`: `!` 는 반대로 뒤집기 (true ↔ false)

```js
  const doneCount = books.filter((b) => b.done).length;
  document.getElementById('count').textContent =
    `전체 ${books.length}권 · 완독 ${doneCount}권`;
```
**⑤ 개수 갱신**: 백틱(`` ` ``) 문자열 안의 `${ }` 에 변수 값을 끼워 넣습니다. (템플릿 리터럴)

```js
  document.querySelectorAll('.tabs button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}
```
**⑥ 탭 강조 갱신**: 탭 버튼 3개를 모두 찾아서, 현재 `filter` 와 같은 버튼에만 `active` 클래스를 붙이고 나머지는 뗍니다.
- `querySelectorAll`: CSS 선택자로 **여러 개**를 찾음 (`getElementById` 는 하나)

### 5-3. 이벤트 연결 — 탭과 폼

```js
document.querySelectorAll('.tabs button').forEach((btn) => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;   // 눌린 탭의 data-filter 값으로 변경
    render();                      // ★ 직접 다시 그리기
  });
});
```
**탭 클릭** → `filter` 변수 변경 → `render()`

```js
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();                           // ① 페이지 새로고침 막기
  const input = document.getElementById('title');
  const error = document.getElementById('error');
  if (!input.value.trim()) {                    // ② 검증: 빈 칸이면
    error.textContent = '제목을 입력하세요.';      //    에러 문구 직접 표시
    return;                                     //    여기서 중단
  }
  error.textContent = '';                       // ③ 에러 지우기
  books.push({ id: nextId++, title: input.value.trim(), done: false }); // ④ 데이터 추가
  input.value = '';                             // ⑤ 입력칸 직접 비우기
  render();                                     // ⑥ ★ 직접 다시 그리기
});
```
- **① `e.preventDefault()`**: form 은 원래 제출하면 페이지를 새로고침합니다. 그러면 데이터가 모두 사라지므로 막습니다.
- **② `trim()`**: 앞뒤 공백 제거. 스페이스만 입력한 것도 빈 값으로 처리합니다.
- **④ `nextId++`**: 현재 값(3)을 쓰고 나서 1 증가 → 다음엔 4
- **⑤⑥**: 입력칸 비우기와 화면 다시 그리기를 **모두 개발자가 직접** 합니다.

### 5-4. 첫 화면 그리기
```js
render();
```
- 페이지가 처음 열릴 때 한 번 호출해서 초기 목록을 그립니다.
- 이 줄을 지우면 처음에 목록과 개수가 비어 있다가, 무언가를 클릭해야 나타납니다.

---

## 전체 흐름 정리

```
[페이지 열림] → render() → 화면 그려짐
                               │
[사용자 클릭/입력] → 이벤트 함수 실행
                     → 데이터(books, filter) 변경
                     → render() 직접 호출 ★
                     → 지우기 → 만들기 → 이벤트 연결 → 붙이기 → 개수/탭 갱신
```

## React 와 연결해서 기억할 것

| Vanilla 파일의 부분 | React 에서는 |
|---|---|
| `let books`, `let filter` | `useState` (state) |
| `render()` 함수 전체 | 컴포넌트의 `return (JSX)` |
| `render()` 직접 호출 (5군데) | **없음**. `setBooks()` 하면 자동 |
| `createElement` + `appendChild` | JSX 로 모습만 선언 |
| `addEventListener('click')` | `onClick={...}` |
| `input.value` 직접 읽고 비우기 | controlled input (`value` + `onChange`) |
| `classList.toggle('active', ...)` | `className={조건 ? 'active' : ''}` |

## 직접 해 볼 실험

1. 토글 버튼 안의 `render();` 를 지우고 저장 → 새로고침 → "완독!" 클릭: **데이터는 바뀌었지만 화면이 그대로**입니다. 이게 Vanilla 의 대표적인 버그 유형입니다.
2. 맨 아래 `render();` 를 지워 보기 → 처음 화면이 비어 있습니다.
3. `e.preventDefault();` 를 지워 보기 → 추가 버튼을 누르면 페이지가 새로고침되며 추가한 책이 사라집니다.
4. F12(개발자 도구) → Elements 탭을 열고 버튼을 눌러 보기 → `ul` 안의 `li` 들이 **통째로 지워졌다 다시 생기는** 모습을 볼 수 있습니다.

실험 후에는 `Ctrl+Z` 로 되돌리세요.
