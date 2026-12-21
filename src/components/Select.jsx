import FormField from './FormField';

// options: [{ value, label }]
export default function Select({ label, name, value, onChange, options, error, required }) {
  return (
    <FormField label={label} htmlFor={name} required={required} error={error}>
      <select id={name} name={name} value={value} onChange={onChange} className="input">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </FormField>
  );
}
