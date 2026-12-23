import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { EMPTY_AUX, positionsFor, presetPositions, splitRoles } from '../_do-thi/kit';
import { edgesOf, parseH9, presetsH9, type H9Input, type H9State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
const presetPosH9 = () =>
  (PRESET_POS ??= presetPositions(presetsH9, (t) => {
    const r = parseH9(t);
    return r.ok ? { ok: true, value: { n: r.value.n, edges: edgesOf(r.value) } } : r;
  }));

export function H9View({ step }: ViewProps<H9Input, H9State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.ans[v]) badges[v] = `ans ${s.ans[v]}`;
  const pos = positionsFor(s.n, s.edges, EMPTY_AUX, presetPosH9());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`${s.n} đảo, mỗi đảo một cổng ra`} />
      <p className="text-sm">
        <span className="text-muted">Đường đang đi: </span>
        <span className="font-mono">{s.path.length ? s.path.join(' → ') : '–'}</span>
      </p>
    </div>
  );
}
