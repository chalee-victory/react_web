import { useCallback, useEffect, useState } from 'react';
import { fetchBooks } from '../lib/booksApi';

// 책 목록 조회 커스텀 훅
// 반환: { books, loading, error, refetch }
export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBooks(await fetchBooks());
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 컴포넌트가 화면에 처음 나타날 때 1번 실행 (load 는 useCallback 으로 고정되어 있음)
  useEffect(() => {
    load();
  }, [load]);

  return { books, loading, error, refetch: load };
}
