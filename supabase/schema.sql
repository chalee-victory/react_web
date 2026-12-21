-- 독서 기록 테이블
-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요.

create table if not exists public.books (
  id          bigint generated always as identity primary key,
  title       text not null,
  author      text not null,
  status      text not null default 'want'
              check (status in ('want', 'reading', 'done')),
  rating      int  not null default 0 check (rating between 0 and 5),
  review      text not null default '',
  finished_at date,
  created_at  timestamptz not null default now()
);

-- RLS(행 단위 보안)를 켜고, 학습용으로 누구나 읽고 쓸 수 있는 정책을 둡니다.
-- 정책이 없으면 에러 없이 "빈 배열"이 돌아와서 데이터가 안 보이는 것처럼 됩니다.
-- (실서비스라면 로그인 사용자 기준 정책으로 바꿔야 합니다.)
alter table public.books enable row level security;

drop policy if exists "books_public_all" on public.books;
create policy "books_public_all" on public.books
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- (선택) 샘플 데이터
insert into public.books (title, author, status, rating, review, finished_at) values
  ('클린 코드', '로버트 C. 마틴', 'done', 5, '함수는 한 가지 일만 해야 한다. 이름 짓기의 중요성을 다시 느꼈다.', '2026-11-30'),
  ('모던 자바스크립트 Deep Dive', '이웅모', 'reading', 4, '클로저와 실행 컨텍스트 부분이 특히 좋았다.', null),
  ('리팩터링 2판', '마틴 파울러', 'want', 0, '', null);
