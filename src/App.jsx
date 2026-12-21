import { BrowserRouter, Route, Routes } from 'react-router';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BookListPage from './pages/BookListPage';
import BookDetailPage from './pages/BookDetailPage';
import BookNewPage from './pages/BookNewPage';
import BookEditPage from './pages/BookEditPage';
import StatsPage from './pages/StatsPage';
import NotFoundPage from './pages/NotFoundPage';

// 라우트 정의: 주소(URL) → 어떤 페이지 컴포넌트를 보여줄지
export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<BookListPage />} />
            <Route path="/books/new" element={<BookNewPage />} />
            <Route path="/books/:id" element={<BookDetailPage />} />
            <Route path="/books/:id/edit" element={<BookEditPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}
