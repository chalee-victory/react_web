import { STATUS_OPTIONS } from '../lib/bookUtils';

// counts: { all, want, reading, done } — 각 탭 옆에 개수 표시
export default function StatusFilter({ value, onChange, counts }) {
  const tabs = [{ value: 'all', label: '전체' }, ...STATUS_OPTIONS];
  return (
    <div className="filter-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          className={value === tab.value ? 'tab active' : 'tab'}
          onClick={() => onChange(tab.value)}
        >
          {tab.label} <span className="tab-count">{counts[tab.value] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
