import { useMemo } from 'react';
import { useBooks } from '../hooks/useBooks';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { STATUS_OPTIONS } from '../lib/bookUtils';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import StarRating from '../components/StarRating';

export default function StatsPage() {
  useDocumentTitle('통계');
  const { books, loading, error, refetch } = useBooks(); // 목록 훅을 다른 페이지에서도 재사용

  const stats = useMemo(() => {
    const rated = books.filter((b) => b.rating > 0);
    const avg = rated.length ? rated.reduce((s, b) => s + b.rating, 0) / rated.length : 0;
    const byStatus = STATUS_OPTIONS.map((o) => ({
      ...o,
      count: books.filter((b) => b.status === o.value).length,
    }));
    return { total: books.length, avg, byStatus };
  }, [books]);

  if (loading) return <Loading message="통계를 계산하는 중…" />;
  if (error) return <ErrorState detail={error.message} onRetry={refetch} />;
  if (books.length === 0) return <EmptyState message="표시할 데이터가 없습니다." />;

  return (
    <section>
      <div className="page-header"><h1>독서 통계</h1></div>
      <div className="stats-grid">
        <div className="card stat"><p className="stat-label">전체 기록</p><p className="stat-value">{stats.total}권</p></div>
        {stats.byStatus.map((s) => (
          <div key={s.value} className="card stat">
            <p className="stat-label">{s.label}</p>
            <p className="stat-value">{s.count}권</p>
            <div className="bar"><div className="bar-fill" style={{ width: `${(s.count / stats.total) * 100}%` }} /></div>
          </div>
        ))}
        <div className="card stat">
          <p className="stat-label">평균 별점</p>
          <p className="stat-value">{stats.avg.toFixed(1)}</p>
          <StarRating value={Math.round(stats.avg)} size="sm" />
        </div>
      </div>
    </section>
  );
}
