import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { DEFAULT_PASSWORD, changePassword, isDefaultPassword, isLoggedIn, login, logout, sha256Hex } from './auth';

describe('đăng nhập admin', () => {
  it('SHA-256 thuần JS khớp với node:crypto', () => {
    for (const s of ['', 'abc', 'Mật khẩu có dấu', 'x'.repeat(55), 'y'.repeat(56), 'z'.repeat(64), 'w'.repeat(200)]) {
      expect(sha256Hex(s)).toBe(createHash('sha256').update(s, 'utf8').digest('hex'));
    }
  });

  it('chỉ admin với đúng mật khẩu mới vào được, sai 5 lần thì khoá 30 giây', () => {
    const t = 1_000_000;
    expect(isLoggedIn()).toBe(false);
    expect(login('giaovien', DEFAULT_PASSWORD, t).ok).toBe(false);
    for (let i = 0; i < 3; i++) expect(login('admin', 'sai', t).ok).toBe(false);
    const locked = login('admin', 'sai', t);
    expect(locked.ok).toBe(false);
    expect(login('admin', DEFAULT_PASSWORD, t + 1000).ok).toBe(false); // đang bị khoá
    expect(login(' Admin ', DEFAULT_PASSWORD, t + 31_000).ok).toBe(true);
    expect(isLoggedIn()).toBe(true);
    expect(isDefaultPassword()).toBe(true);
  });

  it('đổi mật khẩu: kiểm tra mật khẩu cũ, độ dài, nhập lại; sau đó chỉ mật khẩu mới dùng được', () => {
    expect(changePassword('sai', 'matkhau-moi', 'matkhau-moi').ok).toBe(false);
    expect(changePassword(DEFAULT_PASSWORD, 'ngan', 'ngan').ok).toBe(false);
    expect(changePassword(DEFAULT_PASSWORD, 'matkhau-moi', 'matkhau-khac').ok).toBe(false);
    expect(changePassword(DEFAULT_PASSWORD, 'matkhau-moi', 'matkhau-moi').ok).toBe(true);
    expect(isLoggedIn()).toBe(true);
    expect(isDefaultPassword()).toBe(false);
    logout();
    expect(isLoggedIn()).toBe(false);
    expect(login('admin', DEFAULT_PASSWORD, 5_000_000).ok).toBe(false);
    expect(login('admin', 'matkhau-moi', 5_000_000).ok).toBe(true);
  });
});
