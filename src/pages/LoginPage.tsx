import { useEffect, useId, useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Layout';
import { PasswordField, useAuth } from '../components/Auth';
import { login } from '../engine/auth';
import { AUTHOR } from '../data/author';

export function LoginPage() {
  const loggedIn = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const from = (loc.state as { from?: string } | null)?.from ?? '/';
  const userId = useId();
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Đăng nhập | Data Structures & Algorithms';
    return () => {
      document.title = 'Data Structures & Algorithms';
    };
  }, []);

  if (loggedIn) return <Navigate to={from} replace />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = login(user, password);
    if (r.ok) navigate(from, { replace: true });
    else {
      setError(r.message);
      setPassword('');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 font-bold text-[1.05rem] mb-6">
          <Logo />
          Data Structures &amp; Algorithms
        </div>
        <form onSubmit={submit} className="bg-paper border border-line rounded-lg p-6 space-y-4" noValidate>
          <h1 className="text-xl font-bold">Đăng nhập</h1>
          <div>
            <label htmlFor={userId} className="block text-sm font-medium mb-1">
              Tên đăng nhập
            </label>
            <input
              id={userId}
              value={user}
              onChange={(e) => setUser(e.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus
              required
              className="min-h-11 w-full px-3 rounded-md border border-line bg-paper focus:border-accent"
            />
          </div>
          <PasswordField label="Mật khẩu" value={password} onChange={setPassword} autoComplete="current-password" />
          <p className="text-sm text-bad font-medium min-h-5" role="alert">
            {error}
          </p>
          <button type="submit" className="min-h-11 w-full px-4 rounded-md bg-accent text-accent-ink font-medium">
            Đăng nhập
          </button>
        </form>
        <div className="flex items-center gap-3 mt-6 text-sm">
          <img src={AUTHOR.photoSmall} alt="" width={40} height={40} className="rounded-full border border-line" />
          <p className="text-muted">
            Người biên soạn: <span className="text-ink font-semibold">{AUTHOR.name}</span>
          </p>
        </div>
      </div>
    </main>
  );
}
