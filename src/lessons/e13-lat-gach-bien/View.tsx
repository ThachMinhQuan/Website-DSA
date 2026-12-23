import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView, type GridArrow } from '../../renderers/GridView';
import { bits, type E13Input, type E13State } from './trace';

export function E13View({ step }: ViewProps<E13Input, E13State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.m) return <p className="text-sm">Số cách lát: {step.vars['số cách']}</p>;
  const { m, n, g } = s;
  const done = s.c >= n;
  // ô (i, j) đã xử lý xong nếu đứng trước ô hiện tại theo thứ tự cột
  const before = (i: number, j: number) => done || j < s.c || (j === s.c && i < s.r);
  const board: string[][] = [];
  const roles = new Map<string, Role>();
  for (let i = 0; i < m; i++) {
    const row: string[] = [];
    for (let j = 0; j < n; j++) {
      // biên: hàng < r nói về cột c + 1, hàng >= r nói về cột c
      const onProfile = !done && ((i < s.r && j === s.c + 1) || (i >= s.r && j === s.c));
      if (g[i][j] === '#') {
        row.push('#');
        roles.set(`${i},${j}`, 'loai');
      } else if (onProfile) {
        const b = (s.mask >> i) & 1;
        row.push(String(b));
        if (b) roles.set(`${i},${j}`, 'so-sanh');
      } else {
        row.push('');
        if (before(i, j)) roles.set(`${i},${j}`, 'da-chot');
      }
    }
    board.push(row);
  }
  const arrows: GridArrow[] = [];
  if (!done) {
    roles.set(`${s.r},${s.c}`, 'dang-xet');
    if (s.other[0] >= 0) {
      roles.set(`${s.other[0]},${s.other[1]}`, 'dang-xet');
      arrows.push({ from: [s.r, s.c], to: s.other, role: 'dang-xet' });
    }
  }
  const S = 1 << m;
  const masks = Array.from({ length: S }, (_, k) => k);
  const tr = new Map<string, Role>();
  const table = masks.map((k) => {
    const a = rm.get(`m:${k}`);
    if (a) tr.set(`${k},0`, a);
    const b = rm.get(`n:${k}`);
    if (b) tr.set(`${k},1`, b);
    return [s.dp[k] ? String(s.dp[k]) : '', s.nd[k] ? String(s.nd[k]) : ''];
  });
  return (
    <div className="flex flex-wrap gap-4 items-start">
      <div className="min-w-0 space-y-1">
        <GridView
          values={board}
          roles={roles}
          arrows={arrows}
          rowHeaders={Array.from({ length: m }, (_, i) => String(i + 1))}
          colHeaders={Array.from({ length: n }, (_, j) => String(j + 1))}
          cellW={42}
          cellH={42}
          title="Bảng gạch và đường biên"
        />
        <p className="text-sm text-muted" style={{ maxWidth: 320 }}>
          Số 0/1 trên bảng là đường biên ứng với mask đang xét: 1 là ô đã bị gạch phủ trước.
        </p>
      </div>
      <div className="min-w-0">
        <GridView values={table} roles={tr} rowHeaders={masks.map((k) => bits(k, m))} colHeaders={['dp', 'mới']} corner="biên" cellW={56} cellH={26} title="Số cách theo từng đường biên" />
      </div>
    </div>
  );
}
