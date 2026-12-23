import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { F14Input, F14State } from './trace';

const low = (i: number) => i & -i;

export function F14View({ step }: ViewProps<F14Input, F14State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { n, m } = s;
  const rows = Array.from({ length: n }, (_, i) => String(i + 1));
  const cols = Array.from({ length: m }, (_, j) => String(j + 1));
  const gRoles = new Map<string, Role>();
  const bRoles = new Map<string, Role>();
  // ô bit đang tô: tô luôn mảnh hình chữ nhật nó phủ trên lưới thật
  for (const mk of step.marks) {
    if (mk.target.startsWith('b:')) {
      const [i, j] = mk.target.slice(2).split(',').map(Number);
      bRoles.set(`${i - 1},${j - 1}`, mk.role);
      if (step.anchor === 'cong') continue;
      for (let r = i - low(i) + 1; r <= i; r++) for (let c = j - low(j) + 1; c <= j; c++) gRoles.set(`${r - 1},${c - 1}`, 'so-sanh');
    }
  }
  if (s.rect && step.anchor === 'hoi') {
    const [x1, y1, x2, y2] = s.rect;
    for (let r = x1; r <= x2; r++) for (let c = y1; c <= y2; c++) gRoles.set(`${r - 1},${c - 1}`, 'ket-qua');
  }
  for (const mk of step.marks) {
    if (mk.target.startsWith('g:')) {
      const [x, y] = mk.target.slice(2).split(',').map(Number);
      gRoles.set(`${x - 1},${y - 1}`, mk.role);
    }
  }
  const opText = (o: { t: number; p: number[] }) => (o.t === 1 ? `cộng (${o.p[0]},${o.p[1]}) ${o.p[2] >= 0 ? '+' : ''}${o.p[2]}` : `tổng (${o.p[0]},${o.p[1]})..(${o.p[2]},${o.p[3]})`);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {opText(o)}
          </span>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <GridView
          values={Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => String(s.g[i + 1][j + 1] || '')))}
          roles={gRoles}
          rowHeaders={rows}
          colHeaders={cols}
          cellW={30}
          cellH={28}
          title="Lưới thật (để đối chiếu): vùng gạch là phần các ô bit đang dùng phủ"
        />
        <GridView
          values={Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => String(s.bit[i + 1][j + 1])))}
          roles={bRoles}
          rowHeaders={rows}
          colHeaders={cols}
          cellW={30}
          cellH={28}
          title="Lưới bit: ô (i, j) giữ tổng hàng (i − lowbit(i), i], cột (j − lowbit(j), j]"
        />
      </div>
      <p className="text-sm">
        {s.parts.length > 0 && (
          <>
            <span className="text-muted">Đã tính: </span>
            <span className="font-mono">{s.parts.join(', ')}</span>
            <span className="text-muted"> · </span>
          </>
        )}
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}
