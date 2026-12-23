import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { H19Input, H19State } from './trace';

export function H19View({ step }: ViewProps<H19Input, H19State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const n = s.n;
  const roles = new Map<string, Role>();
  for (const m of step.marks) {
    if (m.target.startsWith('cell:')) {
      const [i, j] = m.target.slice(5).split(',').map(Number);
      roles.set(`${i - 1},${j - 1}`, m.role);
    } else if (m.target.startsWith('col:')) {
      const j = Number(m.target.slice(4));
      roles.set(`${n},${j - 1}`, m.role);
    }
  }
  // Ô: chi phí gốc (chi phí rút gọn a − u − v). Hàng cuối: minv của từng cột.
  const values = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => `${s.a[r + 1][c + 1]} (${s.a[r + 1][c + 1] - s.u[r + 1] - s.v[c + 1]})`));
  values.push(Array.from({ length: n }, (_, c) => (s.minv[c + 1] === null ? '∞' : String(s.minv[c + 1]))));
  const rowHeaders = [...Array.from({ length: n }, (_, r) => `thợ ${r + 1}, u=${s.u[r + 1]}`), 'minv'];
  const colHeaders = Array.from({ length: n }, (_, c) => `việc ${c + 1}, v=${s.v[c + 1]}`);
  const job = new Array<number>(n + 1).fill(0);
  for (let j = 1; j <= n; j++) if (s.p[j]) job[s.p[j]] = j;
  return (
    <div className="space-y-3">
      <GridView values={values} roles={roles} rowHeaders={rowHeaders} colHeaders={colHeaders} cellW={92} cellH={34} title="Mỗi ô: chi phí gốc (chi phí rút gọn a − u − v); ô viền đôi là cạnh chặt (rút gọn 0), ô viền dày là cặp đã giao; hàng cuối là minv" />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Đang thêm thợ: </span>
          <span className="font-mono">{s.row || '–'}</span>
          <span className="text-muted">, tổng hiện tại −v[0] = </span>
          <span className="font-mono font-bold">{-s.v[0]}</span>
        </div>
        <div>
          <span className="text-muted">Giao: </span>
          <span className="font-mono">{job.slice(1).map((j, i) => `${i + 1}→${j || '·'}`).join('  ')}</span>
        </div>
      </div>
    </div>
  );
}
