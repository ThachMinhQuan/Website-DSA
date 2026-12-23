// Đọc neo trong tệp code. Quy ước:
//   - Neo đặt cuối dòng: `code;  // @ten-neo` (C++) hoặc `code  # @ten-neo` (Python). Một dòng có thể có nhiều neo.
//   - Khối đọc/ghi tệp nằm giữa hai dòng `// @file-io-begin` và `// @file-io-end`.
// Khi hiển thị, mọi neo và hai dòng đánh dấu khối đều bị ẩn.

export interface CodeLine {
  text: string;
  anchors: string[];
  fileIO: boolean;
}

const TRAILING = /\s*(?:\/\/|#)\s*((?:@[a-z0-9-]+\s*)+)$/;
const BLOCK = /^\s*(?:\/\/|#)\s*@file-io-(begin|end)\s*$/;

export function parseCode(src: string): CodeLine[] {
  const lines = src.replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n');
  const out: CodeLine[] = [];
  let inIO = false;
  for (const raw of lines) {
    const b = BLOCK.exec(raw);
    if (b) {
      inIO = b[1] === 'begin';
      continue;
    }
    const m = TRAILING.exec(raw);
    if (m) {
      const anchors = m[1].trim().split(/\s+/).map((a) => a.slice(1));
      out.push({ text: raw.slice(0, m.index).replace(/\s+$/, ''), anchors, fileIO: inIO });
    } else {
      out.push({ text: raw.replace(/\s+$/, ''), anchors: [], fileIO: inIO });
    }
  }
  return out;
}

/** Các dòng được hiển thị theo công tắc đọc tệp. */
export function visibleLines(lines: CodeLine[], fileIO: boolean): CodeLine[] {
  return lines.filter((l) => fileIO || !l.fileIO);
}

export function anchorSet(src: string): Set<string> {
  const s = new Set<string>();
  for (const l of parseCode(src)) for (const a of l.anchors) s.add(a);
  return s;
}

export function plainText(lines: CodeLine[]): string {
  return lines.map((l) => l.text).join('\n') + '\n';
}
