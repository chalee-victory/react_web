import FormField from './FormField';

export default function Textarea({ label, name, value, onChange, error, required, hint, maxLength, rows = 6, ...rest }) {
  return (
    <FormField label={label} htmlFor={name} required={required} error={error} hint={hint}>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        className="input textarea"
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {maxLength && (
        // 입력값(state) 이 바뀔 때마다 글자 수 표시가 바뀜 → 상태 → 렌더링
        <p className={`char-count ${value.length > maxLength ? 'over' : ''}`}>
          {value.length} / {maxLength}
        </p>
      )}
    </FormField>
  );
}
