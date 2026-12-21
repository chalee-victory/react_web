export default function SearchBox({ value, onChange, placeholder = '검색' }) {
  return (
    <input
      type="search"
      className="input search-box"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
    />
  );
}
