import type { Mark, Role } from './types';

export const ROLE_ORDER: Role[] = ['chua-xet', 'dang-xet', 'so-sanh', 'da-chot', 'loai', 'ket-qua'];

/** Mỗi vai trò: một màu cố định trên toàn web, kèm ký hiệu và kiểu viền để không chỉ dựa vào màu. */
export const ROLE_INFO: Record<Role, { label: string; glyph: string; border: string }> = {
  'chua-xet': { label: 'Chưa xét', glyph: '', border: 'viền mảnh' },
  'dang-xet': { label: 'Đang xét', glyph: '▸', border: 'viền đậm' },
  'so-sanh': { label: 'So sánh', glyph: '?', border: 'viền gạch' },
  'da-chot': { label: 'Đã chốt', glyph: '✓', border: 'viền đôi' },
  loai: { label: 'Bị loại', glyph: '×', border: 'viền chấm, chữ mờ' },
  'ket-qua': { label: 'Kết quả', glyph: '★', border: 'viền dày' },
};

export function roleMap(marks: Mark[]): Map<string, Role> {
  const m = new Map<string, Role>();
  for (const mk of marks) m.set(mk.target, mk.role);
  return m;
}

export function rolesUsed(marks: Mark[]): Role[] {
  const s = new Set(marks.map((m) => m.role));
  return ROLE_ORDER.filter((r) => s.has(r));
}
