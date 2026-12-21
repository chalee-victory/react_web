import { useCallback, useEffect, useState } from 'react';
import { fetchBook } from '../lib/booksApi';

// 책 1권 상세 조회 커스텀 훅
// id 가 바뀌면(/books/1 → /books/2) useEffect 가 다시 실행되어 새로 조회합니다.
export function useBookDetail(id) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // 경쟁 상태(race condition) 방지:
    // 빠르게 다른 책으로 이동하면, 이전 요청의 늦은 응답이 화면을 덮어쓰지 않도록 무시합니다.
    let ignore = false;

    setLoading(true);
    setError(null);
    fetchBook(id)
      .then((data) => {
        if (!ignore) setBook(data);
      })
      .catch((err) => {
        if (!ignore) setError(err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true; // cleanup: 다음 effect 실행 전 / 언마운트 시 호출
    };
  }, [id, reloadKey]);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  return { book, loading, error, refetch };
}
