// 별점 표시/입력 겸용 컴포넌트
// onChange 를 주면 클릭해서 고를 수 있고, 안 주면 읽기 전용으로 표시만 합니다.
export default function StarRating({ value, onChange, size = 'md' }) {
  const readOnly = !onChange;
  return (
    <div className={`stars stars-${size}`} role={readOnly ? 'img' : 'radiogroup'} aria-label={`별점 ${value}점`}>
      {[1, 2, 3, 4, 5].map((n) =>
        readOnly ? (
          <span key={n} className={n <= value ? 'star on' : 'star'}>★</span>
        ) : (
          <button
            key={n}
            type="button"
            className={n <= value ? 'star on' : 'star'}
            onClick={() => onChange(n === value ? 0 : n)} // 같은 별을 다시 누르면 0점
            aria-label={`${n}점`}
          >
            ★
          </button>
        ),
      )}
    </div>
  );
}
