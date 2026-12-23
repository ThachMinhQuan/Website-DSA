/** Bỏ dấu tiếng Việt và đưa về chữ thường để tìm kiếm khi gõ không dấu. */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

/** Tách các số nguyên trên một dòng; trả về null kèm vị trí nếu có từ không phải số nguyên. */
export function parseInts(line: string): { ok: true; nums: number[] } | { ok: false; bad: string } {
  const toks = line.trim().split(/\s+/).filter(Boolean);
  const nums: number[] = [];
  for (const t of toks) {
    if (!/^[+-]?\d+$/.test(t)) return { ok: false, bad: t };
    nums.push(Number(t));
  }
  return { ok: true, nums };
}

/** Tạo các lựa chọn cho câu hỏi đoán trước: bỏ trùng, xếp theo thứ tự (số theo giá trị) để đáp án không luôn đứng đầu. */
export function choices(correct: string | number | bigint, wrong: (string | number | bigint)[]): { options: string[]; answer: number } {
  const all = [...new Set([String(correct), ...wrong.map(String)])];
  const numeric = all.every((s) => /^-?\d+$/.test(s));
  all.sort((a, b) => (numeric ? (BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0) : a.localeCompare(b)));
  return { options: all, answer: all.indexOf(String(correct)) };
}

export function randInt(lo: number, hi: number): number {
  return lo + Math.floor(Math.random() * (hi - lo + 1));
}

export function fmtNum(x: number | null | undefined): string {
  if (x === null || x === undefined) return '∞';
  return String(x);
}
