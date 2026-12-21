import { Link, useLocation } from 'react-router';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import EmptyState from '../components/EmptyState';

export default function NotFoundPage() {
  useDocumentTitle('페이지 없음');
  const { pathname } = useLocation();
  return (
    <EmptyState
      icon="🧭"
      message={`"${pathname}" 페이지를 찾을 수 없습니다.`}
      action={<Link to="/" className="btn btn-primary">홈으로 가기</Link>}
    />
  );
}
