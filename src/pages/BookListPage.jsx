import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useBooks } from '../hooks/useBooks';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import BookList from '../components/BookList';
import StatusFilter from '../components/StatusFilter';
import SearchBox from '../components/SearchBox';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function BookListPage() {
  useDocumentTitle('책 목록');
  const { books, loading, error, refetch } = useBooks();

  // 필터/검색 상태는 이 페이지만 필요하므로 이 페이지에 둡니다.
  const [status, setStatus] = useState('all');
  const [keyword, setKeyword] = useState('');

  // [보너스] useMemo: books/status/keyword 가 바뀔 때만 다시 계산
  const filteredBooks = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return books.filter((b) => {
      const matchStatus = status === 'all' || b.status === status;
      const matchKeyword =
        !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      return matchStatus && matchKeyword;
    });
  }, [books, status, keyword]);

  const counts = useMemo(() => {
    const c = { all: books.length, want: 0, reading: 0, done: 0 };
    books.forEach((b) => { c[b.status] = (c[b.status] ?? 0) + 1; });
    return c;
  }, [books]);

  // 비동기 4가지 상태: loading → error → empty → success 순서로 분기 (early return)
  function renderContent() {
    if (loading) return <Loading message="책 목록을 불러오는 중…" />;
    if (error) return <ErrorState detail={error.message} onRetry={refetch} />;
    if (books.length === 0) {
      return (
        <EmptyState
          message="표시할 데이터가 없습니다."
          action={<Link to="/books/new" className="btn btn-primary">첫 기록 만들기</Link>}
        />
      );
    }
    if (filteredBooks.length === 0) {
      return <EmptyState icon="🔍" message="조건에 맞는 책이 없습니다." />;
    }
    return <BookList books={filteredBooks} />;
  }

  return (
    <section>
      <div className="page-header">
        <h1>책 목록</h1>
        <Link to="/books/new" className="btn btn-primary">+ 새 기록</Link>
      </div>
      <div className="toolbar">
        <StatusFilter value={status} onChange={setStatus} counts={counts} />
        <SearchBox value={keyword} onChange={setKeyword} placeholder="제목 또는 저자 검색" />
      </div>
      {renderContent()}
    </section>
  );
}
