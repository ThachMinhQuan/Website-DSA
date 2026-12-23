import type { EditorProps, ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { ensurePositions, type Positions } from '../../renderers/graph';
import { GraphEditor } from '../../renderers/GraphEditor';
import { GraphView } from '../../renderers/GraphView';
import { parseG11, presetsG11, type G11Input, type G11State } from './trace';

/** Vị trí đỉnh chỉ dùng cho đúng đồ thị đã sắp xếp nó. */
export interface G11Aux {
  key: string;
  pos: Positions;
}

export const graphKey = (n: number, edges: { u: number; v: number; w: number }[]) => `${n}|${edges.map((e) => `${e.u}-${e.v}`).join(',')}`;

const PRESET_POS = new Map<string, Positions>();
for (const p of presetsG11) {
  const r = parseG11(p.text);
  if (r.ok && p.pos) PRESET_POS.set(graphKey(r.value.n, r.value.edges), p.pos);
}

export function positionsFor(input: G11Input, aux: G11Aux): Positions {
  const key = graphKey(input.n, input.edges);
  return ensurePositions(input.n, aux.key === key ? aux.pos : PRESET_POS.get(key));
}

const fmt = (d: number | null) => (d === null ? '∞' : String(d));

export function G11View({ step, input, aux }: ViewProps<G11Input, G11State, G11Aux>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const nodeRoles = new Map<number, Role>();
  const edgeRoles = new Map<number, Role>();
  rm.forEach((role, t) => {
    if (t.startsWith('node:')) nodeRoles.set(Number(t.slice(5)), role);
    if (t.startsWith('edge:')) edgeRoles.set(Number(t.slice(5)), role);
  });
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = v === s.s ? `s: ${fmt(s.dist[v])}` : fmt(s.dist[v]);
  const pos = positionsFor(input, aux);

  return (
    <div>
      <GraphView n={s.n} edges={s.edges} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị có hướng ${s.n} đỉnh, ${s.edges.length} cạnh, nguồn ${s.s}`} />
      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 mt-2 items-start">
        <div>
          <p className="text-sm font-semibold mb-1">Heap: các cặp (dist, đỉnh), nhỏ nhất ở đầu</p>
          {s.heap.length === 0 ? (
            <p className="text-sm text-muted">Rỗng</p>
          ) : (
            <ol className="flex flex-wrap gap-1.5" aria-label="Nội dung heap">
              {s.heap.map(([d, v], k) => {
                const stale = s.done[v] || s.dist[v] !== d;
                return (
                  <li
                    key={k}
                    className={`font-mono text-sm px-2 py-0.5 rounded border ${
                      k === 0 ? 'border-2 border-[var(--r-dang-xet-s)] bg-[var(--r-dang-xet-f)]' : stale ? 'border-dotted border-[var(--r-loai-s)] text-[var(--r-loai-t)] line-through' : 'border-line bg-paper'
                    }`}
                    title={stale ? 'Cặp cũ: sẽ bị bỏ qua khi lấy ra' : undefined}
                  >
                    ({d}, {v}){stale && <span className="sr-only"> (cũ)</span>}
                  </li>
                );
              })}
            </ol>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold mb-1">Mảng dist</p>
          <ArrayView values={s.dist.slice(1).map(fmt)} roles={s.dist.slice(1).map((_, i) => nodeRoles.get(i + 1))} indexLabel={(i) => String(i + 1)} cell={40} maxScale={1.2} title="Mảng dist" />
          {s.truth && !s.negCycle && (
            <p className="text-sm mt-1">
              Đường ngắn nhất thật (Bellman-Ford): <span className="font-mono">{s.truth.slice(1).map(fmt).join(' ')}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function G11Editor({ input, onText, aux, setAux }: EditorProps<G11Input, G11Aux>) {
  if (!input) return <p className="text-bad">Dữ liệu hiện tại chưa hợp lệ. Sửa trong ô nhập trước.</p>;
  const pos = positionsFor(input, aux);
  const toText = (n: number, edges: { u: number; v: number; w: number }[], s: number) => `${n} ${edges.length} ${s}\n${edges.map((e) => `${e.u} ${e.v} ${e.w}`).join('\n')}`.trim();
  return (
    <div>
      <label className="flex items-center gap-2 text-sm mb-2">
        Đỉnh nguồn s
        <select
          value={input.s}
          onChange={(e) => onText(toText(input.n, input.edges, Number(e.target.value)))}
          className="min-h-11 px-2 rounded-md border border-line bg-paper"
        >
          {Array.from({ length: input.n }, (_, i) => i + 1).map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <GraphEditor
        data={{ n: input.n, edges: input.edges, directed: true }}
        pos={pos}
        maxN={15}
        allowNegative
        onChange={(d, p) => {
          if (d.edges.length > 40) return;
          setAux({ key: graphKey(d.n, d.edges), pos: p });
          onText(toText(d.n, d.edges, Math.min(input.s, d.n)));
        }}
        onPos={(p) => setAux({ key: graphKey(input.n, input.edges), pos: p })}
      />
    </div>
  );
}
