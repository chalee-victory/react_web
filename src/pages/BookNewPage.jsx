import { useNavigate } from 'react-router';
import { createBook } from '../lib/booksApi';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import BookForm from '../components/BookForm';

export default function BookNewPage() {
  useDocumentTitle('새 기록');
  const navigate = useNavigate();
  const { showToast } = useToast();

  // BookForm 이 검증을 끝낸 값을 넘겨주면, 페이지가 실제 저장과 이동을 담당
  async function handleCreate(payload) {
    const created = await createBook(payload); // 실패하면 예외 → BookForm 이 에러 표시
    showToast('새 독서 기록을 저장했습니다.');
    navigate(`/books/${created.id}`);
  }

  return (
    <section>
      <div className="page-header"><h1>새 독서 기록</h1></div>
      <BookForm onSubmit={handleCreate} onCancel={() => navigate(-1)} submitLabel="등록하기" />
    </section>
  );
}
