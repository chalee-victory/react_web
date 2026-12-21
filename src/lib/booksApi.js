// Supabase 와 직접 통신하는 함수만 모아둔 계층입니다.
// 페이지/컴포넌트는 이 파일을 직접 부르지 않고, hooks 를 통해 사용합니다.
import { supabase, isSupabaseConfigured } from './supabase';

const TABLE = 'books';

function getClient() {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase 환경변수가 설정되지 않았습니다. .env 파일(배포 시에는 대시보드 Environment Variables)을 확인하세요.',
    );
  }
  return supabase;
}

// Supabase 는 실패해도 예외를 던지지 않고 { data, error } 를 돌려줍니다.
// 여기서 error 를 예외로 바꿔서, 위쪽 코드는 try/catch 하나로 처리할 수 있게 합니다.
function unwrap({ data, error }) {
  if (error) throw new Error(error.message);
  return data;
}

export async function fetchBooks() {
  const res = await getClient()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });
  return unwrap(res);
}

export async function fetchBook(id) {
  const res = await getClient().from(TABLE).select('*').eq('id', id).maybeSingle();
  return unwrap(res); // 없으면 null
}

export async function createBook(values) {
  const res = await getClient().from(TABLE).insert(values).select().single();
  return unwrap(res);
}

export async function updateBook(id, values) {
  const res = await getClient().from(TABLE).update(values).eq('id', id).select().single();
  return unwrap(res);
}

export async function deleteBook(id) {
  const res = await getClient().from(TABLE).delete().eq('id', id);
  unwrap(res);
}
