import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useBookDetail } from '../hooks/useBookDetail';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { deleteBook } from '../lib/booksApi';
import { formatDate } from '../lib/bookUtils';
import { useToast } from '../context/ToastContext';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import StatusBadge from '../components/StatusBadge';
import StarRating from '../components/StarRating';
import Button from '../components/Button';

export default function BookDetailPage() {
  const { id } = useParams(); // 주소 /books/:id 의 id 값
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { book, loading, error, refetch } = useBookDetail(id);
  useDocumentTitle(book?.title ?? '책 상세');

  const [confirming, setConfirming] = useState(false); // 삭제 확인 단계
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  async function handleDelete() {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteBook(id);
      showToast(`"${book.title}" 기록을 삭제했습니다.`);
      navigate('/books', { replace: true }); // 삭제 후 목록으로 이동
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  }

  if (loading) return <Loading message="책 정보를 불러오는 중…" />;
  if (error) return <ErrorState detail={error.message} onRetry={refetch} />;
  if (!book) {
    return (
      <EmptyState
        icon="📕"
        message="해당 책 기록을 찾을 수 없습니다."
        action={<Link to="/books" className="btn btn-secondary">목록으로</Link>}
      />
    );
  }

  return (
    <article className="card detail">
      <Link to="/books" className="back-link">← 목록으로</Link>
      <div className="detail-head">
        <StatusBadge status={book.status} />
        <StarRating value={book.rating} />
      </div>
      <h1 className="detail-title">{book.title}</h1>
      <p className="detail-author">{book.author}</p>

      <dl className="detail-meta">
        <div><dt>등록일</dt><dd>{formatDate(book.created_at)}</dd></div>
        {book.finished_at && <div><dt>완독일</dt><dd>{formatDate(book.finished_at)}</dd></div>}
      </dl>

      <h2 className="detail-subtitle">감상</h2>
      <p className="detail-review">{book.review || '아직 작성한 감상이 없습니다.'}</p>

      {deleteError && <div className="alert alert-error" role="alert">삭제에 실패했습니다: {deleteError}</div>}

      <div className="form-actions">
        {confirming ? (
          // 상태(confirming) 에 따라 버튼 영역이 바뀜 → 상태 → 렌더링
          <>
            <span className="confirm-text">정말 삭제할까요?</span>
            <Button variant="secondary" onClick={() => setConfirming(false)} disabled={deleting}>취소</Button>
            <Button variant="danger" onClick={handleDelete} loading={deleting} loadingText="삭제 중…">삭제</Button>
          </>
        ) : (
          <>
            <Link to={`/books/${book.id}/edit`} className="btn btn-secondary">수정</Link>
            <Button variant="danger" onClick={() => setConfirming(true)}>삭제</Button>
          </>
        )}
      </div>
    </article>
  );
}
