import { useId, useState, useSyncExternalStore } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getVersion, isLoggedIn, subscribe } from '../engine/auth';

// Vẽ lại khi đăng nhập, đăng xuất hoặc đổi mật khẩu (kể cả ở thẻ khác).
export function useAuth() {
  useSyncExternalStore(subscribe, getVersion);
  return isLoggedIn();
}

// Chặn mọi trang bên trong: chưa đăng nhập thì chuyển sang /dang-nhap, nhớ trang đang mở để quay lại.
export function RequireAuth() {
  const loggedIn = useAuth();
  const loc = useLocation();
  if (!loggedIn) return <Navigate to="/dang-nhap" replace state={{ from: `${loc.pathname}${loc.search}${loc.hash}` }} />;
  return <Outlet />;
}

export function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
  autoFocus?: boolean;
}) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-1">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          required
          className="min-h-11 grow min-w-0 px-3 rounded-md border border-line bg-paper focus:border-accent"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-pressed={show}
          aria-label={show ? `Ẩn ${label.toLowerCase()}` : `Hiện ${label.toLowerCase()}`}
          className="min-h-11 px-3 rounded-md border border-line bg-paper text-sm hover:border-accent shrink-0"
        >
          {show ? 'Ẩn' : 'Hiện'}
        </button>
      </div>
    </div>
  );
}
