import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { C7Input, C7State } from './trace';

export function C7View({ step }: ViewProps<C7Input, C7State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.n;
  const candAt = new Map(s.cand.map((x, i) => [`${x.r},${x.c}`, { ...x, i }]));

  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (let r = 0; r < n; r++) {
    const row: string[] = [];
    for (let c = 0; c < n; c++) {
      const key = `${r},${c}`;
      const v = s.board[r][c];
      const cd = candAt.get(key);
      if (v > 0) row.push(String(v));
      else if (cd) row.push(s.warn ? `·${cd.deg}` : `#${cd.i + 1}`);
      else row.push('');
      const mark = rm.get(`cell:${key}`);
      if (mark) roles.set(key, mark);
      else if (v > 0) roles.set(key, 'da-chot');
      else if (cd && cd.i < s.tryIdx) roles.set(key, 'loai');
    }
    values.push(row);
  }

  const arrows: GridArrow[] = [];
  if (s.cur) for (const x of s.cand) arrows.push({ from: s.cur, to: [x.r, x.c], role: x === s.cand[Math.max(0, s.tryIdx)] ? 'dang-xet' : 'chua-xet' });

  const filled = s.board.reduce((a, row) => a + row.filter((v) => v > 0).length, 0);
  const cellSize = n <= 6 ? 44 : n <= 8 ? 38 : 34;
  return (
    <div className="space-y-2">
      <GridView
        values={values}
        roles={roles}
        rowHeaders={Array.from({ length: n }, (_, i) => `hàng ${i + 1}`)}
        colHeaders={Array.from({ length: n }, (_, i) => String(i + 1))}
        arrows={arrows}
        cellW={cellSize}
        cellH={cellSize}
        title={`Bàn ${n} × ${n}, đã đi ${filled} ô`}
      />
      <p className="text-xs text-muted">
        Số trong ô là bước mã đi qua ô đó.{' '}
        {s.warn ? 'Ô ghi ·k là ô kế tiếp có k lối ra, mũi tên đậm chỉ ô đang thử.' : 'Ô ghi #k là ứng viên thứ k theo thứ tự hướng cố định.'} Ô mờ là ứng viên đã thử và thất bại.
      </p>
      <p className="text-sm">
        Lời gọi: <span className="font-mono font-bold">{s.calls}</span>, quay lui: <span className="font-mono font-bold">{s.backs}</span>
      </p>
    </div>
  );
}
