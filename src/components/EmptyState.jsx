// 데이터가 0개일 때의 화면. action 으로 "첫 기록 만들기" 같은 버튼을 넣을 수 있습니다.
export default function EmptyState({ message = '표시할 데이터가 없습니다.', icon = '📭', action }) {
  return (
    <div className="state-box">
      <p className="state-icon">{icon}</p>
      <p className="state-title">{message}</p>
      {action}
    </div>
  );
}
