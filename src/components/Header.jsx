import { Link, NavLink } from 'react-router';

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/books', label: '책 목록', end: true },
  { to: '/books/new', label: '새 기록', end: false },
  { to: '/stats', label: '통계', end: false },
];

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">📚 나의 독서 기록</Link>
      <nav className="nav">
        {NAV_ITEMS.map((item) => (
          // NavLink 는 현재 주소와 일치하면 isActive 가 true → 메뉴 강조
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
