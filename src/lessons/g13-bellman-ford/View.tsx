import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG13, presetsG13, type D, type G13Input, type G13State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG13 = () => (PRESET_POS ??= presetPositions(presetsG13, parseG13));

const show = (d: D) => (d === null ? '∞' : String(d));

export function G13View({ step, input, aux }: ViewProps<G13Input, G13State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = s.neg[v] ? '−∞' : show(s.dist[v]);
  const pos = positionsFor(input.n, input.edges, aux, presetPosG13());
  const cols = Array.from({ length: s.n }, (_, i) => i + 1);
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Mê cung ${s.n} phòng, xuất phát từ ${s.s}; nhãn trên đỉnh là dist`} />
      <div className="prose-ctq overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>sau vòng</th>
              {cols.map((v) => (
                <th key={v}>{v}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.history.map((row, r) => (
              <tr key={r}>
                <td>{r}</td>
                {cols.map((v) => (
                  <td key={v} className="font-mono" style={r > 0 && row[v] !== s.history[r - 1][v] ? { background: 'var(--r-so-sanh-f)' } : undefined}>
                    {show(row[v])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
