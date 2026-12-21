// variant: 'primary' | 'secondary' | 'danger'
// loading 이 true 면 비활성화 + 진행 중 문구 표시 (중복 제출 방지)
export default function Button({
  children,
  variant = 'primary',
  loading = false,
  loadingText = '처리 중…',
  disabled,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <>
          <span className="spinner spinner-sm" aria-hidden="true" /> {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}
