import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { setItem } from '../engine/storage';
import { isDefaultPassword, logout } from '../engine/auth';
import { useAuth } from './Auth';
import { AUTHOR } from '../data/author';

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    setItem('ctq-theme', dark ? 'dark' : 'light');
  }, [dark]);
  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-pressed={dark}
      className="min-h-11 min-w-11 px-3 rounded-md border border-line bg-paper text-sm hover:border-accent"
    >
      {dark ? 'Giao diện sáng' : 'Giao diện tối'}
    </button>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
      <rect width="32" height="32" rx="6" fill="var(--c-accent)" />
      <path d="M8 22h4v-6H8zm6 0h4V10h-4zm6 0h4v-9h-4z" fill="var(--c-accent-ink)" />
    </svg>
  );
}

export function Layout() {
  const loc = useLocation();
  const navigate = useNavigate();
  useAuth();
  useEffect(() => {
    // Đổi trang thì về đầu trang, trừ khi đang trỏ tới một mục trong trang.
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  const nav = 'min-h-11 px-3 inline-flex items-center rounded-md text-[0.95rem]';
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#noi-dung" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-paper border border-accent px-3 py-2 rounded z-50">
        Bỏ qua đến nội dung
      </a>
      <header className="border-b border-line bg-paper">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link to="/" className="flex items-center gap-2 font-bold text-[1.05rem] min-h-11">
            <Logo />
            Data Structures &amp; Algorithms
          </Link>
          <nav aria-label="Chính" className="flex flex-wrap gap-1 ml-auto">
            <NavLink to="/danh-muc" className={({ isActive }) => `${nav} ${isActive ? 'bg-accent-soft text-accent font-semibold' : 'hover:bg-accent-soft'}`}>
              Danh mục
            </NavLink>
            <NavLink to="/tien-do" className={({ isActive }) => `${nav} ${isActive ? 'bg-accent-soft text-accent font-semibold' : 'hover:bg-accent-soft'}`}>
              Tiến độ
            </NavLink>
            <NavLink to="/tai-khoan" className={({ isActive }) => `${nav} ${isActive ? 'bg-accent-soft text-accent font-semibold' : 'hover:bg-accent-soft'}`}>
              Tài khoản
            </NavLink>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/dang-nhap', { replace: true });
              }}
              className="min-h-11 px-3 rounded-md border border-line bg-paper text-sm hover:border-accent"
            >
              Đăng xuất
            </button>
          </nav>
        </div>
      </header>
      {isDefaultPassword() && loc.pathname !== '/tai-khoan' && (
        <div className="bg-hl border-b border-line">
          <p className="max-w-7xl mx-auto px-4 py-2 text-sm">
            Tài khoản admin đang dùng mật khẩu mặc định.{' '}
            <Link to="/tai-khoan" className="text-accent underline font-medium">
              Đổi mật khẩu
            </Link>
          </p>
        </div>
      )}
      <main id="noi-dung" className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-line bg-paper mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center gap-4 text-sm">
          <img src={AUTHOR.photoSmall} alt="" width={48} height={48} className="rounded-full border border-line" />
          <p>
            Người biên soạn: <span className="font-semibold">{AUTHOR.name}</span>, {AUTHOR.role}.
          </p>
          <p className="text-muted sm:ml-auto">Lời giảng, đề bài và code đều tự soạn. Code đã được biên dịch và đối chiếu với lời giải vét cạn.</p>
        </div>
      </footer>
    </div>
  );
}
