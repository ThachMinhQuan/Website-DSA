import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ensurePositions, type GEdge } from '../../renderers/graph';
import { GraphView } from '../../renderers/GraphView';
import { GridView } from '../../renderers/GridView';
import { setText, type E12Input, type E12State } from './trace';

export function E12View({ step }: ViewProps<E12Input, E12State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">Đường ngắn nhất: {step.vars['ngắn nhất']}</p>;
  const n = s.n;
  const edges: GEdge[] = [];
  const eid = new Map<string, number>();
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      eid.set(`${i},${j}`, edges.length);
      edges.push({ u: i + 1, v: j + 1, w: s.c[i][j] });
    }
  const key = (a: number, b: number) => eid.get(`${Math.min(a, b)},${Math.max(a, b)}`) as number;
  const nodeRoles = new Map<number, Role>();
  for (let i = 0; i < n; i++) if ((s.mask >> i) & 1) nodeRoles.set(i + 1, 'da-chot');
  const edgeRoles = new Map<number, Role>();
  for (const [a, b] of s.tour) if (a >= 0) edgeRoles.set(key(a, b), 'ket-qua');
  if (step.anchor === 'chuyen' || step.anchor === 'co-so' || step.anchor === 've') nodeRoles.set(s.j + 1, 'dang-xet');
  if (step.anchor === 've') edgeRoles.set(key(s.j, 0), 'dang-xet');
  if (s.from >= 0) {
    nodeRoles.set(s.from + 1, 'so-sanh');
    edgeRoles.set(key(s.from, s.j), 'dang-xet');
  }
  // chỉ các mask chứa thành phố 1 (mask lẻ)
  const masks: number[] = [];
  for (let m = 1; m < 1 << n; m += 2) masks.push(m);
  const roles = new Map<string, Role>();
  const values = masks.map((m, r) =>
    Array.from({ length: n }, (_, j) => {
      const v = s.dp[m][j];
      const role = rm.get(`d:${m},${j}`) ?? (v !== null ? 'da-chot' : undefined);
      if (role) roles.set(`${r},${j}`, role);
      return v === null ? '' : String(v);
    }),
  );
  return (
    <div className="flex flex-wrap gap-4 items-start">
      <div className="min-w-0" style={{ width: 480, maxWidth: '100%' }}>
        <GraphView n={n} edges={edges} directed={false} pos={ensurePositions(n, undefined)} nodeRoles={nodeRoles} edgeRoles={edgeRoles} title="Các thành phố và khoảng cách" />
      </div>
      <div className="min-w-0">
        <GridView
          values={values}
          roles={roles}
          rowHeaders={masks.map((m) => setText(m, n).replace(/[{}]/g, ''))}
          colHeaders={Array.from({ length: n }, (_, j) => String(j + 1))}
          corner="tập \ j"
          cellW={40}
          cellH={26}
          title="dp[tập][j]: đi đúng tập, đang ở j"
        />
      </div>
    </div>
  );
}
