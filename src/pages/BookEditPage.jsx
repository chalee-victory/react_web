import { useNavigate, useParams } from 'react-router';
import { useBookDetail } from '../hooks/useBookDetail';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { updateBook } from '../lib/booksApi';
import { toFormValues } from '../lib/bookUtils';
import { useToast } from '../context/ToastContext';
import BookForm from '../components/BookForm';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function BookEditPage() {
  useDocumentTitle('기록 수정');
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { book, loading, error, refetch } = useBookDetail(id); // 상세 훅을 재사용

  async function handleUpdate(payload) {
    await updateBook(id, payload);
    showToast('수정 내용을 저장했습니다.');
    navigate(`/books/${id}`);
  }

  if (loading) return <Loading message="기존 기록을 불러오는 중…" />;
  if (error) return <ErrorState detail={error.message} onRetry={refetch} />;
  if (!book) return <EmptyState icon="📕" message="수정할 책 기록을 찾을 수 없습니다." />;

  return (
    <section>
      <div className="page-header"><h1>독서 기록 수정</h1></div>
      {/* key 를 주면 다른 책으로 바뀔 때 폼 상태가 새로 초기화됩니다 */}
      <BookForm
        key={book.id}
        initialValues={toFormValues(book)}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/books/${id}`)}
        submitLabel="수정 완료"
      />
    </section>
  );
}
