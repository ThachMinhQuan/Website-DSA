import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ensurePositions, type GEdge } from '../../renderers/graph';
import { GraphView } from '../../renderers/GraphView';
import { GridView } from '../../renderers/GridView';
import { splitRoles } from '../_do-thi/kit';
import type { G1Input, G1State } from './trace';

const chip = (role: Role | undefined) =>
  role ? { background: `var(--r-${role}-f)`, borderColor: `var(--r-${role}-s)`, textDecoration: role === 'loai' ? 'line-through' : undefined } : undefined;

export function G1View({ step }: ViewProps<G1Input, G1State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const rm = roleMap(step.marks);
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const edges: GEdge[] = s.edges.map(([u, v]) => ({ u, v, w: 1 }));
  if (s.removed) {
    edgeRoles.set(edges.length, 'loai');
    edges.push({ u: s.removed[0], v: s.removed[1], w: 1 });
  }
  const matRoles = new Map<string, Role>();
  for (let i = 1; i <= s.n; i++) for (let j = 1; j <= s.n; j++) {
    const r = rm.get(`m:${i},${j}`);
    if (r) matRoles.set(`${i - 1},${j - 1}`, r);
  }
  const names = Array.from({ length: s.n }, (_, k) => String(k + 1));
  const opText = (o: { t: number; u: number; v: number }) => `${o.t === 1 ? 'thêm' : 'xoá'} ${o.u}–${o.v}`;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span key={i} className="rounded border px-1.5 py-0.5 font-mono" style={i === s.cur ? chip('dang-xet') : i < s.cur ? { opacity: 0.5 } : undefined}>
            {opText(o)}
          </span>
        ))}
      </div>
      <GraphView n={s.n} edges={edges} directed={false} weighted={false} pos={ensurePositions(s.n, undefined)} nodeRoles={nodeRoles} edgeRoles={edgeRoles} title={`Đồ thị vô hướng ${s.n} đỉnh, ${s.edges.length} cạnh`} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-sm font-semibold">Ma trận kề ({s.n}×{s.n} ô)</p>
          <GridView values={s.mat.slice(1).map((r) => r.slice(1).map((x) => (x ? '1' : '·')))} roles={matRoles} rowHeaders={names} colHeaders={names} cellW={26} cellH={24} title="Ma trận kề" />
        </div>
        <div className="space-y-3">
          <div>
            <p className="mb-1 text-sm font-semibold">Danh sách kề</p>
            <div className="space-y-0.5 font-mono text-sm">
              {s.adj.slice(1).map((nb, k) => (
                <div key={k} className="flex items-center gap-1" style={s.row === k + 1 ? { background: 'var(--r-dang-xet-f)' } : undefined}>
                  <span className="w-12 text-muted">adj[{k + 1}]</span>
                  {nb.map((y) => (
                    <span key={y} className="rounded border px-1" style={chip(rm.get(`l:${k + 1},${y}`))}>
                      {y}
                    </span>
                  ))}
                  {s.removed && (s.removed[0] === k + 1 || s.removed[1] === k + 1) && (
                    <span className="rounded border px-1" style={chip('loai')}>
                      {s.removed[0] === k + 1 ? s.removed[1] : s.removed[0]}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold">Danh sách cạnh</p>
            <div className="flex flex-wrap gap-1 font-mono text-sm">
              {s.edges.map(([u, v], k) => (
                <span key={k} className="rounded border px-1" style={chip(rm.get(`e:${k}`))}>
                  ({u}, {v})
                </span>
              ))}
              {s.removed && (
                <span className="rounded border px-1" style={chip('loai')}>
                  ({s.removed[0]}, {s.removed[1]})
                </span>
              )}
              {!s.edges.length && !s.removed && <span className="text-muted">trống</span>}
            </div>
          </div>
        </div>
      </div>
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}
