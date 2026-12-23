import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { G4Input, G4State } from './trace';

export function G4View({ step }: ViewProps<G4Input, G4State, undefined>) {
  const s = step.state;
  if (!s.r) return <p className="text-sm">{step.message}</p>;
  const rm = roleMap(step.marks);
  const roles = new Map<string, Role>();
  rm.forEach((role, key) => roles.set(key, role));
  const values = s.land.map((row, i) => row.map((isLand, j) => (!isLand ? '·' : s.label[i]?.[j] ? String(s.label[i][j]) : '#')));
  return (
    <div className="space-y-3">
      <GridView
        values={values}
        roles={roles}
        rowHeaders={Array.from({ length: s.r }, (_, i) => String(i + 1))}
        colHeaders={Array.from({ length: s.c }, (_, j) => String(j + 1))}
        cellW={40}
        cellH={36}
        title={`Ảnh ${s.r}×${s.c}, nối ${s.dirs} hướng: '#' là đất chưa loang, số là số hiệu đảo, '·' là nước`}
      />
      <div className="text-sm">
        <span className="text-muted">Hàng đợi: </span>
        <span className="font-mono">{s.queue.length ? s.queue.map(([i, j]) => `(${i + 1},${j + 1})`).join(' ') : 'rỗng'}</span>
      </div>
      <p className="text-sm">
        <span className="text-muted">Nối {s.dirs} hướng: số đảo </span>
        <span className="font-mono">{s.cnt}</span>
        <span className="text-muted">, diện tích lớn nhất </span>
        <span className="font-mono">{s.best}</span>
      </p>
    </div>
  );
}
