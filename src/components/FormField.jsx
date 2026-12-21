// 라벨 + 입력 요소 + 에러 메시지를 묶는 공통 틀
export default function FormField({ label, htmlFor, required, error, hint, children }) {
  return (
    <div className={`field ${error ? 'field-error' : ''}`}>
      <label htmlFor={htmlFor} className="field-label">
        {label} {required && <span className="required">*</span>}
      </label>
      {children}
      {hint && !error && <p className="field-hint">{hint}</p>}
      {error && <p className="field-error-msg" role="alert">{error}</p>}
    </div>
  );
}
