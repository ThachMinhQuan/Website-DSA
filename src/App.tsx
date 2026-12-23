import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { RequireAuth } from './components/Auth';
import { Layout } from './components/Layout';
import { AccountPage } from './pages/AccountPage';
import { LoginPage } from './pages/LoginPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProgressPage } from './pages/ProgressPage';

// Trang bài học kéo theo KaTeX, Prism và khung vẽ: tải riêng khi mở bài.
const LessonPage = lazy(() => import('./pages/LessonPage').then((m) => ({ default: m.LessonPage })));

const Loading = () => <p className="max-w-7xl mx-auto px-4 py-10 text-muted">Đang tải…</p>;

// HashRouter: web tĩnh trên GitHub Pages không cần cấu hình chuyển hướng phía máy chủ.
export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="dang-nhap" element={<LoginPage />} />
        {/* Mọi trang còn lại phải đăng nhập tài khoản admin. */}
        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="tai-khoan" element={<AccountPage />} />
            <Route path="danh-muc" element={<CatalogPage />} />
            <Route
              path="bai/:code"
              element={
                <Suspense fallback={<Loading />}>
                  <LessonPage />
                </Suspense>
              }
            />
            <Route path="tien-do" element={<ProgressPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}
