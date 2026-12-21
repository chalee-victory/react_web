import FormField from './FormField';

// controlled input: value 와 onChange 를 부모(state 소유자)에게서 받습니다.
export default function Input({ label, name, value, onChange, error, required, hint, type = 'text', ...rest }) {
  return (
    <FormField label={label} htmlFor={name} required={required} error={error} hint={hint}>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="input"
        aria-invalid={Boolean(error)}
        {...rest}
      />
    </FormField>
  );
}
