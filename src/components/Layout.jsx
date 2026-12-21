import { Outlet } from 'react-router';
import Header from './Header';

// 공통 레이아웃: 모든 페이지에 헤더를 붙이고, 페이지 내용은 <Outlet /> 자리에 렌더링됩니다.
export default function Layout() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">나의 독서 기록 · React SPA 미션</footer>
    </div>
  );
}
