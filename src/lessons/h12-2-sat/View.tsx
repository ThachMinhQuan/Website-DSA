import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import type { Positions } from '../../renderers/graph';
import { splitRoles } from '../_do-thi/kit';
import { litName, type H12Input, type H12State } from './trace';

/** Hàng trên: literal i (đội i họp sáng); hàng dưới: ¬i. So le để cạnh không đè lên đỉnh. */
function layout(n: number): Positions {
  const pos: Positions = {};
  const gap = n > 1 ? 500 / (n - 1) : 0;
  for (let i = 0; i < n; i++) {
    const x = n > 1 ? 70 + i * gap : 320;
    pos[2 * i + 1] = { x, y: i % 2 ? 140 : 60 };
    pos[2 * i + 2] = { x, y: i % 2 ? 260 : 340 };
  }
  return pos;
}

export function H12View({ step }: ViewProps<H12Input, H12State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const N = 2 * s.n;
  const labels: Record<number, string> = {};
  const badges: Record<number, string> = {};
  for (let k = 0; k < N; k++) {
    labels[k + 1] = litName(k);
    if (s.comp[k]) badges[k + 1] = `tp ${s.comp[k]}`;
    else if (s.num[k]) badges[k + 1] = `${s.num[k]}/${s.low[k]}`;
  }
  return (
    <div className="space-y-3">
      <GraphView n={N} edges={s.edges} directed weighted={false} pos={layout(s.n)} labels={labels} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị kéo theo ${N} đỉnh; hàng trên: đội họp sáng, hàng dưới (¬): họp chiều; nhãn num/low hoặc số thành phần`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">stk: </span>
          <span className="font-mono">{s.stk.length ? s.stk.map(litName).join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">Ca đã chọn: </span>
          <span className="font-mono">{s.value.map((v, i) => `${i + 1}:${v < 0 ? '?' : v ? 'sáng' : 'chiều'}`).join('  ')}</span>
        </div>
      </div>
    </div>
  );
}
