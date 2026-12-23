import { useEffect, useState, type FormEvent } from 'react';
import { PasswordField, useAuth } from '../components/Auth';
import { ADMIN_USER, MIN_PASSWORD, changePassword, isDefaultPassword } from '../engine/auth';

export function AccountPage() {
  useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.title = 'Tài khoản | Data Structures & Algorithms';
    return () => {
      document.title = 'Data Structures & Algorithms';
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = changePassword(current, next, confirm);
    if (r.ok) {
      setError('');
      setDone(true);
      setCurrent('');
      setNext('');
      setConfirm('');
    } else {
      setDone(false);
      setError(r.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Tài khoản</h1>
      <p className="mt-2">
        Đang đăng nhập bằng tài khoản <span className="font-semibold">{ADMIN_USER}</span>.
      </p>
      {isDefaultPassword() && (
        <p className="mt-3 text-sm text-bad font-medium">Tài khoản đang dùng mật khẩu mặc định. Hãy đổi mật khẩu bên dưới.</p>
      )}

      <form onSubmit={submit} className="mt-6 bg-paper border border-line rounded-lg p-6 space-y-4" noValidate>
        <h2 className="text-lg font-bold">Đổi mật khẩu</h2>
        <PasswordField label="Mật khẩu hiện tại" value={current} onChange={setCurrent} autoComplete="current-password" />
        <PasswordField label="Mật khẩu mới" value={next} onChange={setNext} autoComplete="new-password" />
        <PasswordField label="Nhập lại mật khẩu mới" value={confirm} onChange={setConfirm} autoComplete="new-password" />
        <p className="text-xs text-muted">Ít nhất {MIN_PASSWORD} ký tự, khác mật khẩu hiện tại.</p>
        <p className={`text-sm font-medium min-h-5 ${done ? 'text-ok' : 'text-bad'}`} role="status">
          {done ? 'Đã đổi mật khẩu. Lần đăng nhập sau dùng mật khẩu mới.' : error}
        </p>
        <button type="submit" className="min-h-11 px-4 rounded-md bg-accent text-accent-ink font-medium">
          Đổi mật khẩu
        </button>
      </form>
    </div>
  );
}
