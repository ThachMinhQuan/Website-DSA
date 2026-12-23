// Lưu tiến độ bằng localStorage; nếu trình duyệt chặn (chế độ riêng tư, iframe...) thì giữ trong bộ nhớ.

const memory = new Map<string, string>();

function ls(): Storage | null {
  try {
    const s = window.localStorage;
    const k = '__ctq_probe__';
    s.setItem(k, '1');
    s.removeItem(k);
    return s;
  } catch {
    return null;
  }
}

export function getItem(key: string): string | null {
  const s = ls();
  if (s) {
    try {
      return s.getItem(key);
    } catch {
      /* rơi xuống bộ nhớ */
    }
  }
  return memory.get(key) ?? null;
}

export function setItem(key: string, value: string): void {
  memory.set(key, value);
  const s = ls();
  if (s) {
    try {
      s.setItem(key, value);
    } catch {
      /* đã giữ trong bộ nhớ */
    }
  }
}

export function storageAvailable(): boolean {
  return ls() !== null;
}
