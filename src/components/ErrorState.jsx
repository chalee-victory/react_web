import Button from './Button';

// 모든 페이지의 에러 화면을 이 컴포넌트 하나로 통일합니다.
export default function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.', detail, onRetry }) {
  return (
    <div className="state-box state-error" role="alert">
      <p className="state-icon">⚠️</p>
      <p className="state-title">{message}</p>
      {detail && <p className="state-detail">{detail}</p>}
      {onRetry && <Button variant="secondary" onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}
