import { Link } from 'react-router';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isSupabaseConfigured } from '../lib/supabase';

export default function HomePage() {
  useDocumentTitle('홈');
  return (
    <section className="hero">
      <h1>📚 나의 독서 기록</h1>
      <p>읽고 싶은 책, 읽는 중인 책, 다 읽은 책을 기록하고 감상을 남겨보세요.</p>
      <div className="hero-actions">
        <Link to="/books" className="btn btn-primary">책 목록 보기</Link>
        <Link to="/books/new" className="btn btn-secondary">새 기록 추가</Link>
      </div>
      {!isSupabaseConfigured && (
        <div className="alert alert-warning">
          Supabase 환경변수가 아직 설정되지 않았습니다. README 의 "Supabase 설정" 단계를 먼저 진행하세요.
        </div>
      )}
    </section>
  );
}
