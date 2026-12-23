import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseH11, presetsH11, type H11Input, type H11State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosH11 = () => (PRESET_POS ??= presetPositions(presetsH11, parseH11));

export function H11View({ step, input, aux }: ViewProps<H11Input, H11State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.num[v]) badges[v] = `${s.num[v]}/${s.low[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosH11());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Mạng ${s.n} máy; nhãn trên đỉnh là num/low; cạnh viền đôi đã thuộc một cụm`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Ngăn xếp DFS: </span>
          <span className="font-mono">{s.stack.length ? s.stack.join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">Ngăn xếp đỉnh vs: </span>
          <span className="font-mono">{s.vs.length ? s.vs.join(' ') : 'rỗng'}</span>
        </div>
      </div>
      <div className="text-sm">
        <span className="text-muted">Các cụm đã cắt: </span>
        {s.blocks.length ? (
          <span className="font-mono">
            {s.blocks.map((b, i) => (
              <span key={i} className={i === s.blocks.length - 1 && step.anchor === 'khoi' ? 'font-bold text-accent' : ''}>
                {i ? ', ' : ''}
                {`{${[...b].sort((x, y) => x - y).join(' ')}}`}
              </span>
            ))}
          </span>
        ) : (
          <span>chưa có</span>
        )}
      </div>
    </div>
  );
}
