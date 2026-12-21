import { useEffect } from 'react';

// 페이지마다 브라우저 탭 제목을 바꿔주는 작은 훅
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | 나의 독서 기록` : '나의 독서 기록';
  }, [title]);
}
