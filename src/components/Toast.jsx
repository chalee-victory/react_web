// type: 'success' | 'error'
export default function Toast({ message, type = 'success', onClose }) {
  return (
    <div className={`toast toast-${type}`}>
      <span>{type === 'success' ? '✅' : '❌'} {message}</span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="닫기">×</button>
    </div>
  );
}
