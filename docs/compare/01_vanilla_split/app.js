// 01_vanilla.html 의 script 부분을 분리한 파일
// index.html 에서 <script src="app.js" defer> 로 불러옵니다.

// ── 데이터 ─────────────────────────────
let books = [
  { id: 1, title: '클린 코드', done: true },
  { id: 2, title: '모던 자바스크립트 Deep Dive', done: false },
];
let filter = 'all';
let nextId = 3;

// ── 화면을 "직접" 다시 그리는 함수 ──────
// 데이터가 바뀔 때마다 개발자가 이 함수를 "잊지 말고" 호출해야 합니다.
function render() {
  const list = document.getElementById('list');
  list.innerHTML = ''; // ① 기존 목록을 통째로 지움

  const visible = books.filter((b) =>
    filter === 'all' ? true : filter === 'done' ? b.done : !b.done,
  );

  if (visible.length === 0) {
    list.innerHTML = '<li class="empty">표시할 데이터가 없습니다.</li>';
  }

  visible.forEach((book) => {
    // ② 요소를 하나하나 만들고
    const li = document.createElement('li');
    if (book.done) li.classList.add('done');

    const span = document.createElement('span');
    span.textContent = book.title;

    const toggle = document.createElement('button');
    toggle.textContent = book.done ? '다시 읽기' : '완독!';
    // ③ 이벤트도 요소마다 직접 연결
    toggle.addEventListener('click', () => {
      book.done = !book.done;
      render(); // ← 빠뜨리면 화면이 안 바뀜!
    });

    const del = document.createElement('button');
    del.textContent = '삭제';
    del.addEventListener('click', () => {
      books = books.filter((b) => b.id !== book.id);
      render(); // ← 여기도
    });

    li.append(span, toggle, del);
    list.appendChild(li); // ④ 직접 붙이기
  });

  // ⑤ 개수 표시도 직접 갱신
  const doneCount = books.filter((b) => b.done).length;
  document.getElementById('count').textContent =
    `전체 ${books.length}권 · 완독 ${doneCount}권`;

  // ⑥ 탭 강조도 직접 갱신
  document.querySelectorAll('.tabs button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

// ── 이벤트 연결 ────────────────────────
document.querySelectorAll('.tabs button').forEach((btn) => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    render();
  });
});

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('title');
  const error = document.getElementById('error');
  if (!input.value.trim()) {
    error.textContent = '제목을 입력하세요.'; // 에러 표시도 직접
    return;
  }
  error.textContent = '';
  books.push({ id: nextId++, title: input.value.trim(), done: false });
  input.value = ''; // 입력칸 비우기도 직접
  render();
});

render(); // 처음 화면 그리기
